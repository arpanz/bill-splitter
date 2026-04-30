import { useState, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';

export type Person = {
  id: string;
  name: string;
  color: string;
};

export type SplitMethod = 'EQUAL' | 'EXACT' | 'PERCENTAGE';

export type Item = {
  id: string;
  name: string;
  price: number;
  splitMethod: SplitMethod;
  assignments: Record<string, number>; // personId -> value (could be boolean for EQUAL, amount for EXACT, percentage for PERCENTAGE)
};

export type ExtraCharge = {
  id: string;
  name: string;
  type: 'PERCENTAGE' | 'FIXED';
  amount: number;
};

const COLORS = [
  '#E53935', // Red
  '#43A047', // Green
  '#1E88E5', // Blue
  '#FDD835', // Yellow
  '#8E24AA', // Purple
  '#FB8C00', // Orange
  '#00ACC1', // Cyan
  '#D81B60', // Pink
];

export function useBillSplitter() {
  const [people, setPeople] = useState<Person[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [charges, setCharges] = useState<ExtraCharge[]>([
    { id: 'tax', name: 'Tax', type: 'PERCENTAGE', amount: 0 },
    { id: 'tip', name: 'Tip', type: 'PERCENTAGE', amount: 0 }
  ]);

  const addPerson = (name: string) => {
    if (!name.trim()) return;
    setPeople((prev) => [
      ...prev,
      {
        id: uuidv4(),
        name,
        color: COLORS[prev.length % COLORS.length]
      }
    ]);
  };

  const removePerson = (id: string) => {
    setPeople((prev) => prev.filter((p) => p.id !== id));
    // Remove person from all item assignments
    setItems((prev) => 
      prev.map(item => {
        const newAssignments = { ...item.assignments };
        delete newAssignments[id];
        return { ...item, assignments: newAssignments };
      })
    );
  };

  const addItem = (name: string, price: number) => {
    if (!name.trim() || price <= 0) return;
    setItems((prev) => [
      ...prev,
      {
        id: uuidv4(),
        name,
        price,
        splitMethod: 'EQUAL',
        assignments: {}
      }
    ]);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateItemAssignment = (itemId: string, personId: string, value: number) => {
    setItems((prev) => 
      prev.map(item => {
        if (item.id !== itemId) return item;
        const newAssignments = { ...item.assignments };
        if (value === 0 && item.splitMethod === 'EQUAL') {
          delete newAssignments[personId];
        } else {
          newAssignments[personId] = value;
        }
        return { ...item, assignments: newAssignments };
      })
    );
  };

  const setItemSplitMethod = (itemId: string, method: SplitMethod) => {
    setItems((prev) => 
      prev.map(item => {
        if (item.id !== itemId) return item;
        return { ...item, splitMethod: method, assignments: {} };
      })
    );
  };

  const updateCharge = (id: string, amount: number) => {
    setCharges((prev) => 
      prev.map(c => c.id === id ? { ...c, amount } : c)
    );
  };

  // Calculations
  const calculatedResults = useMemo(() => {
    let subtotal = 0;
    const totalsByPerson: Record<string, { itemTotal: number; tipTotal: number; taxTotal: number }> = {};
    
    people.forEach(p => {
      totalsByPerson[p.id] = { itemTotal: 0, tipTotal: 0, taxTotal: 0 };
    });

    items.forEach(item => {
      subtotal += item.price;
      
      const assignedPersonIds = Object.keys(item.assignments);
      if (assignedPersonIds.length === 0) return;

      if (item.splitMethod === 'EQUAL') {
        const splitAmount = item.price / assignedPersonIds.length;
        assignedPersonIds.forEach(pId => {
          if (totalsByPerson[pId]) totalsByPerson[pId].itemTotal += splitAmount;
        });
      } else if (item.splitMethod === 'EXACT') {
        assignedPersonIds.forEach(pId => {
          if (totalsByPerson[pId]) totalsByPerson[pId].itemTotal += item.assignments[pId] || 0;
        });
      } else if (item.splitMethod === 'PERCENTAGE') {
        assignedPersonIds.forEach(pId => {
          const percentage = item.assignments[pId] || 0;
          if (totalsByPerson[pId]) totalsByPerson[pId].itemTotal += item.price * (percentage / 100);
        });
      }
    });

    let totalTaxAmount = 0;
    let totalTipAmount = 0;

    const taxCharge = charges.find(c => c.id === 'tax');
    const tipCharge = charges.find(c => c.id === 'tip');

    if (taxCharge && taxCharge.amount > 0) {
      if (taxCharge.type === 'PERCENTAGE') {
        totalTaxAmount = subtotal * (taxCharge.amount / 100);
      } else {
        totalTaxAmount = taxCharge.amount;
      }
    }

    if (tipCharge && tipCharge.amount > 0) {
      if (tipCharge.type === 'PERCENTAGE') {
        totalTipAmount = subtotal * (tipCharge.amount / 100);
      } else {
        totalTipAmount = tipCharge.amount;
      }
    }

    // Distribute tax & tip proportionally based on itemTotal
    people.forEach(p => {
      const shareRatio = subtotal > 0 ? totalsByPerson[p.id].itemTotal / subtotal : 0;
      totalsByPerson[p.id].taxTotal = totalTaxAmount * shareRatio;
      totalsByPerson[p.id].tipTotal = totalTipAmount * shareRatio;
    });

    return {
      subtotal,
      totalTaxAmount,
      totalTipAmount,
      totalAmount: subtotal + totalTaxAmount + totalTipAmount,
      personTotals: people.map(p => {
        const pTotals = totalsByPerson[p.id];
        return {
          person: p,
          ...pTotals,
          grandTotal: pTotals.itemTotal + pTotals.taxTotal + pTotals.tipTotal
        }
      })
    };
  }, [people, items, charges]);

  return {
    people,
    items,
    charges,
    addPerson,
    removePerson,
    addItem,
    removeItem,
    updateItemAssignment,
    setItemSplitMethod,
    updateCharge,
    calculatedResults
  };
}