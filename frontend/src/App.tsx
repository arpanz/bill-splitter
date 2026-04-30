import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Trash2, ArrowRight, DollarSign, Users, UserPlus, FileText } from 'lucide-react';
import { useBillSplitter } from './hooks/useBillSplitter';
import { cn } from './lib/utils'; // wait, I created lib/utils

function App() {
  const {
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
  } = useBillSplitter();

  const [newPersonName, setNewPersonName] = useState('');
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');

  const handleAddPerson = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPersonName.trim()) {
      addPerson(newPersonName);
      setNewPersonName('');
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(newItemPrice);
    if (newItemName.trim() && !isNaN(price)) {
      addItem(newItemName, price);
      setNewItemName('');
      setNewItemPrice('');
    }
  };

  const tax = charges.find(c => c.id === 'tax');
  const tip = charges.find(c => c.id === 'tip');

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-paper font-sans text-ink">
      
      {/* LEFT PANEL: EDITOR */}
      <div className="w-full lg:w-3/5 p-6 lg:p-12 lg:pr-8 xl:p-16 flex flex-col gap-16">
        
        <header className="mb-4">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-accent mb-2"
          >
            <DollarSign className="w-6 h-6" strokeWidth={3} />
            <span className="font-mono font-bold tracking-widest uppercase text-sm">Aesthetic Splitting</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-editorial text-7xl md:text-9xl tracking-tight leading-[0.9] text-ink uppercase"
          >
            Splits.
          </motion.h1>
        </header>

        {/* SECTION: PEOPLE */}
        <section className="space-y-6">
          <div className="flex bg-ink text-paper items-center justify-between px-6 py-4 rounded-xl border border-ink shadow-[6px_6px_0_0_#1C1C1A]">
            <h2 className="font-mono font-bold text-xl uppercase tracking-widest flex items-center gap-3">
              <Users className="w-5 h-5" /> Diners
            </h2>
            <div className="text-paper/60 font-mono text-sm">{people.length} seated</div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <AnimatePresence>
              {people.map(person => (
                <motion.div 
                  key={person.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, filter: 'blur(4px)' }}
                  className="group flex items-center gap-2 bg-secondary-paper px-4 py-2 rounded-full border-2 border-ink border-b-4 hover:-translate-y-1 hover:shadow-lg transition-all"
                >
                  <div className="w-3 h-3 rounded-full border border-ink" style={{ backgroundColor: person.color }} />
                  <span className="font-sans font-bold uppercase text-sm">{person.name}</span>
                  <button 
                    onClick={() => removePerson(person.id)}
                    className="ml-2 text-ink/40 hover:text-accent transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" strokeWidth={3} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <form onSubmit={handleAddPerson} className="flex gap-2 relative">
            <input 
              type="text" 
              placeholder="Who else is eating?"
              value={newPersonName}
              onChange={e => setNewPersonName(e.target.value)}
              className="flex-1 bg-transparent border-b-4 border-ink py-4 px-2 font-mono text-xl focus:outline-none focus:border-accent placeholder:text-ink/30 transition-colors"
            />
            <button 
              type="submit"
              disabled={!newPersonName.trim()}
              className="absolute right-0 bottom-2 bg-ink text-paper px-6 py-2 font-mono font-bold uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent hover:text-ink transition-colors flex items-center gap-2 cursor-pointer"
            >
              <UserPlus className="w-5 h-5" /> Add
            </button>
          </form>
        </section>

        {/* SECTION: ITEMS */}
        <section className="space-y-6">
          <div className="flex bg-ink text-paper items-center justify-between px-6 py-4 rounded-xl border border-ink shadow-[6px_6px_0_0_#1C1C1A]">
            <h2 className="font-mono font-bold text-xl uppercase tracking-widest flex items-center gap-3">
              <FileText className="w-5 h-5" /> Items
            </h2>
            <div className="text-paper/60 font-mono text-sm">{items.length} ordered</div>
          </div>

          <div className="space-y-6">
            <AnimatePresence>
              {items.map(item => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="bg-secondary-paper border-2 border-ink border-b-[8px] rounded-bl-3xl rounded-tr-3xl p-6 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-ink/5 rounded-bl-full -z-10 transition-transform group-hover:scale-125 duration-500" />
                  
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="font-editorial font-bold text-4xl text-ink leading-none mb-1">{item.name}</h3>
                      <div className="font-mono text-accent text-2xl font-bold">${item.price.toFixed(2)}</div>
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-ink hover:text-white bg-paper hover:bg-accent p-3 rounded-full border-2 border-ink transition-all cursor-pointer shadow-[2px_2px_0_0_#1C1C1A]"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  {people.length > 0 && (
                    <div className="space-y-4 border-t-2 border-ink pt-6">
                      
                      <div className="flex gap-2 p-1.5 bg-ink/5 rounded-xl border border-ink/20 w-fit">
                        {['EQUAL', 'EXACT', 'PERCENTAGE'].map(method => (
                          <button
                            key={method}
                            onClick={() => setItemSplitMethod(item.id, method as any)}
                            className={cn(
                              "px-4 py-2 font-mono text-xs uppercase font-bold rounded-lg transition-all cursor-pointer",
                              item.splitMethod === method 
                                ? "bg-ink text-paper shadow-md" 
                                : "text-ink/60 hover:text-ink hover:bg-paper"
                            )}
                          >
                            {method}
                          </button>
                        ))}
                      </div>

                      <div className="flex gap-3 flex-wrap pt-2">
                        {people.map(person => {
                          const isAssigned = item.assignments[person.id] !== undefined;
                          
                          if (item.splitMethod === 'EQUAL') {
                            return (
                              <button
                                key={person.id}
                                onClick={() => updateItemAssignment(item.id, person.id, isAssigned ? 0 : 1)}
                                className={cn(
                                  "flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all font-sans font-bold text-sm cursor-pointer",
                                  isAssigned 
                                    ? "border-ink bg-paper shadow-[3px_3px_0_0_#1C1C1A]" 
                                    : "border-ink/20 bg-transparent text-ink/50 hover:bg-ink/5 hover:border-ink/50"
                                )}
                              >
                                <div className="w-3 h-3 rounded-full border border-ink shadow-sm" style={{ backgroundColor: person.color }} />
                                {person.name}
                              </button>
                            )
                          }

                          return (
                            <div key={person.id} className="flex items-center gap-3 bg-paper border-2 border-ink rounded-xl px-4 py-2 shadow-[2px_2px_0_0_#1C1C1A]">
                               <div className="w-3 h-3 rounded-full border border-ink" style={{ backgroundColor: person.color }} />
                               <span className="font-sans font-bold text-sm w-16 truncate uppercase">{person.name}</span>
                               <input 
                                  type="number"
                                  min="0"
                                  step="any"
                                  placeholder="0"
                                  value={item.assignments[person.id] || ''}
                                  onChange={e => updateItemAssignment(item.id, person.id, parseFloat(e.target.value))}
                                  className="w-16 bg-transparent text-right font-mono font-bold text-lg focus:outline-none focus:text-accent border-b-2 border-ink/20 focus:border-accent"
                               />
                               <span className="font-mono text-ink/40 font-bold">
                                  {item.splitMethod === 'PERCENTAGE' ? '%' : '$'}
                               </span>
                            </div>
                          );
                        })}
                      </div>

                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <form onSubmit={handleAddItem} className="flex flex-col sm:flex-row gap-6 bg-accent text-white p-8 rounded-tr-3xl rounded-bl-3xl border-2 border-ink shadow-[6px_6px_0_0_#1C1C1A]">
            <div className="flex-1 space-y-2">
              <label className="font-mono text-xs uppercase tracking-widest text-white/80">Item Name</label>
              <input 
                type="text" 
                placeholder="Spicy Rigatoni"
                value={newItemName}
                onChange={e => setNewItemName(e.target.value)}
                className="w-full bg-transparent border-b-4 border-ink py-2 font-sans font-bold text-2xl focus:outline-none focus:border-white placeholder:text-white/40 text-ink"
              />
            </div>
            <div className="w-full sm:w-32 space-y-2">
               <label className="font-mono text-xs uppercase tracking-widest text-white/80">Price</label>
               <div className="relative">
                 <span className="absolute left-0 top-3 font-mono text-ink/40 font-bold text-2xl">$</span>
                 <input 
                  type="number" 
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={newItemPrice}
                  onChange={e => setNewItemPrice(e.target.value)}
                  className="w-full bg-transparent border-b-4 border-ink py-2 pl-6 font-mono font-bold text-2xl focus:outline-none focus:border-white placeholder:text-white/40 text-ink"
                 />
               </div>
            </div>
            <button 
              type="submit"
              disabled={!newItemName.trim() || !newItemPrice}
              className="mt-6 sm:mt-0 bg-ink hover:bg-white hover:text-ink text-paper px-8 py-2 font-mono font-bold uppercase tracking-wider disabled:opacity-50 transition-all flex items-center justify-center gap-2 rounded-xl cursor-pointer shadow-[4px_4px_0_0_rgba(255,255,255,0.2)]"
            >
              <Plus className="w-6 h-6" /> ADD
            </button>
          </form>
        </section>

        {/* SECTION: EXTRAS (TAX/TIP) */}
         <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-paper border-4 border-ink p-8 rounded-tr-3xl rounded-bl-3xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 border-[16px] border-ink/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
               <h3 className="font-editorial text-4xl mb-4 text-ink">
                 Tax.
               </h3>
               <div className="flex gap-4 items-center">
                  <input 
                    type="number"
                    min="0"
                    step="any"
                    value={tax?.amount || ''}
                    onChange={e => updateCharge('tax', parseFloat(e.target.value) || 0)}
                    className="w-32 bg-transparent border-b-4 border-ink py-2 font-mono font-bold text-4xl focus:outline-none focus:border-accent text-ink"
                  />
                  <span className="font-mono text-2xl text-ink/40 font-bold">%</span>
               </div>
            </div>
            <div className="bg-ink border-4 border-ink p-8 rounded-tr-3xl rounded-bl-3xl relative overflow-hidden text-paper">
               <div className="absolute bottom-0 right-0 w-32 h-32 border-[16px] border-paper/10 rounded-full translate-y-1/2 translate-x-1/2 pointer-events-none" />
               <h3 className="font-editorial text-4xl mb-4">
                 Tip.
               </h3>
               <div className="flex gap-4 items-center">
                  <input 
                    type="number"
                    min="0"
                    step="any"
                    value={tip?.amount || ''}
                    onChange={e => updateCharge('tip', parseFloat(e.target.value) || 0)}
                    className="w-32 bg-transparent border-b-4 border-accent py-2 font-mono font-bold text-4xl focus:outline-none focus:border-paper text-accent"
                  />
                  <span className="font-mono text-2xl text-paper/40 font-bold">%</span>
               </div>
            </div>
         </section>

      </div>

      {/* RIGHT PANEL: RECEIPT */}
      <div className="w-full lg:w-2/5 bg-ink p-4 md:p-8 lg:p-12 relative flex justify-center border-l-8 border-accent">
        
        <div className="sticky top-12 w-full max-w-md h-fit">
            
            <motion.div 
               initial={{ y: 50, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               className="bg-[var(--color-receipt-bg)] text-ink p-8 shadow-2xl relative zigzag-top zigzag-bottom filter drop-shadow-[0_20px_20px_rgba(0,0,0,0.5)]"
            >
                <div className="text-center mb-10">
                  <h2 className="font-editorial text-5xl mb-2 font-bold uppercase tracking-widest">Receipt</h2>
                  <p className="font-mono text-xs uppercase tracking-widest text-ink/60">
                    Host: AI Asssitant • Date: {new Date().toLocaleDateString()}
                  </p>
                </div>

                <div className="border-dashed-custom w-full h-[2px] mb-8" />

                <div className="space-y-4 mb-8 font-mono text-sm leading-relaxed">
                  <div className="flex justify-between text-ink/40 mb-4 font-bold tracking-wider">
                    <span>ITEM</span>
                    <span>PRICE</span>
                  </div>
                  {items.length === 0 ? (
                    <div className="text-center text-ink/30 py-8 italic font-sans text-lg">Your order is empty</div>
                  ) : (
                    items.map(item => (
                      <div key={item.id} className="flex justify-between items-end group">
                        <span className="font-bold flex-1 border-b-[1.5px] border-ink/20 border-dotted mr-4 pb-1 group-hover:border-ink/50 transition-colors">
                          {item.name}
                        </span>
                        <span className="font-bold">${item.price.toFixed(2)}</span>
                      </div>
                    ))
                  )}
                </div>

                <div className="border-dashed-custom w-full h-[2px] mb-8" />
                
                <div className="space-y-3 font-mono text-sm mb-8">
                   <div className="flex justify-between text-ink/60">
                     <span>Subtotal</span>
                     <span>${calculatedResults.subtotal.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between text-ink/60">
                     <span>Tax ({tax?.amount || 0}%)</span>
                     <span>${calculatedResults.totalTaxAmount.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between text-ink/60">
                     <span>Tip ({tip?.amount || 0}%)</span>
                     <span>${calculatedResults.totalTipAmount.toFixed(2)}</span>
                   </div>
                </div>

                <div className="border-dashed-custom w-full h-[2px] mb-8" />

                <div className="flex justify-between items-end mb-10 font-sans font-extrabold text-5xl tracking-tight">
                   <span className="font-editorial text-5xl">TOTAL</span>
                   <span>${calculatedResults.totalAmount.toFixed(2)}</span>
                </div>

                <div className="bg-ink text-paper p-6 -mx-8 mb-6 shadow-inner">
                  <h4 className="font-mono font-bold text-sm uppercase tracking-widest mb-6 flex items-center gap-3 text-accent border-b-2 border-paper/10 pb-4">
                    <ArrowRight className="w-5 h-5" /> Division of cost
                  </h4>
                  <div className="space-y-5">
                    {calculatedResults.personTotals.length === 0 ? (
                      <div className="font-mono text-sm text-paper/40 italic">Add diners to see split</div>
                    ) : (
                      calculatedResults.personTotals.map(({ person, grandTotal }) => (
                        <div key={person.id} className="flex justify-between items-center group relative">
                          <div className="flex items-center gap-4">
                            <div className="w-4 h-4 rounded-full border-2 border-paper/20 group-hover:scale-125 transition-transform" style={{ backgroundColor: person.color }} />
                            <span className="font-sans font-bold text-xl uppercase tracking-wider">{person.name}</span>
                          </div>
                          <span className="font-mono font-bold text-2xl text-paper group-hover:text-accent transition-colors">
                            ${grandTotal.toFixed(2)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {people.length > 0 && calculatedResults.totalAmount > 0 && Math.abs(calculatedResults.totalAmount - calculatedResults.personTotals.reduce((s,p) => s + p.grandTotal, 0)) > 0.05 && (
                  <div className="bg-accent/20 text-accent p-4 text-xs font-mono mb-6 rounded-lg border-2 border-accent uppercase font-bold leading-relaxed shadow-sm">
                    Warning: Split does not match total exactly. Verify inputs.
                  </div>
                )}
                
                <div className="text-center mt-12 pb-4">
                  {/* barcode effect */}
                  <div className="flex justify-center h-12 gap-[2px] opacity-80 mb-6">
                     <div className="w-1 bg-ink h-full"></div>
                     <div className="w-2 bg-ink h-full"></div>
                     <div className="w-1 bg-ink h-full"></div>
                     <div className="w-3 bg-ink h-full"></div>
                     <div className="w-1 bg-ink h-full"></div>
                     <div className="w-1 bg-ink h-full"></div>
                     <div className="w-2 bg-ink h-full"></div>
                     <div className="w-4 bg-ink h-full"></div>
                     <div className="w-1 bg-ink h-full"></div>
                     <div className="w-2 bg-ink h-full"></div>
                     <div className="w-3 bg-ink h-full"></div>
                     <div className="w-1 bg-ink h-full"></div>
                  </div>
                  <p className="font-mono text-xs text-ink/60 uppercase tracking-[0.4em] font-bold">
                    Scan to pay
                  </p>
                </div>
            </motion.div>

        </div>
      </div>

    </div>
  );
}

export default App;