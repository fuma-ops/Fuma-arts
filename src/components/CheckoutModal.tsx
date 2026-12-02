import React, { useState } from 'react';
import { CartItem } from './CartDrawer';
import { X, ShieldCheck, Lock, CreditCard, CheckCircle2, Download, ArrowRight } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onCompleteOrder: (orderDetails: { name: string; email: string; address: string; orderId: string }) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onCompleteOrder
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('12/28');
  const [cvc, setCvc] = useState('888');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setOrderComplete(true);
      const orderId = 'FUMA-' + Math.floor(100000 + Math.random() * 900000);
      setGeneratedOrderId(orderId);
      onCompleteOrder({ name, email, address: '', orderId });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#FFD5EA]">
        
        {/* Header */}
        <div className="p-6 border-b border-[#FFD5EA] flex items-center justify-between bg-[#FFF7FB]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#ED1C80]" />
            <h2 className="text-lg font-serif-display font-bold text-stone-900">Secure Checkout (USD $)</h2>
          </div>
          {!orderComplete && (
            <button onClick={onClose} className="p-2 rounded-full hover:bg-pink-100/60 text-stone-600 transition-colors">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {orderComplete ? (
          <div className="p-8 md:p-12 text-center">
            <div className="w-20 h-20 bg-pink-50 text-[#ED1C80] rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-pink-100">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <span className="text-xs uppercase tracking-widest text-[#ED1C80] font-bold">Order Confirmed</span>
            <h3 className="text-3xl font-serif-display font-bold text-stone-900 mt-2">Thank you, {name}!</h3>
            <p className="text-stone-600 text-sm mt-2 max-w-md mx-auto leading-relaxed">
              Order <span className="font-mono font-bold text-stone-900">{generatedOrderId}</span> is complete. A confirmation receipt and digital access link have been sent to <span className="font-semibold text-stone-900">{email}</span>.
            </p>

            <div className="mt-8 p-6 bg-[#FFF7FB] rounded-2xl border border-[#FFD5EA] text-left">
              <h4 className="text-xs uppercase tracking-wider text-stone-800 font-bold mb-2">Instant Digital Download Ready</h4>
              <p className="text-xs text-stone-600 mb-4">Your 300 DPI master files are ready to download immediately.</p>
              
              <button
                onClick={onClose}
                className="w-full py-4 bg-[#ED1C80] hover:bg-[#d41570] text-white rounded-full text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <Download className="w-4 h-4" />
                Access My Downloads Portal
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
            {/* Order Summary Box */}
            <div className="p-4 bg-[#FFF7FB] rounded-2xl border border-[#FFD5EA]">
              <div className="flex justify-between text-xs font-bold text-stone-700 mb-2 uppercase">
                <span>Items ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
                <span>Subtotal</span>
              </div>
              <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs text-stone-600">
                    <span className="truncate max-w-[260px] font-medium">{item.product.title} ({item.ratio}) x{item.quantity}</span>
                    <span className="font-mono font-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-[#FFD5EA] flex justify-between text-base font-bold text-stone-900">
                <span>Total Due</span>
                <span className="font-mono text-[#ED1C80]">${subtotal.toFixed(2)} USD</span>
              </div>
            </div>

            {/* Customer Details */}
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-wider text-stone-800 font-bold">1. Customer & Delivery Email</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Claire Fontaine"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#ED1C80]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 mb-1">Email (for files & receipt)</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="claire@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#ED1C80]"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs uppercase tracking-wider text-stone-800 font-bold">2. Payment Method</h3>
                <div className="flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                  <Lock className="w-3 h-3" />
                  <span>256-Bit SSL Encrypted</span>
                </div>
              </div>

              {/* Tabs: Credit Card / Stripe or PayPal */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2.5 px-4 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-2 ${
                    paymentMethod === 'card'
                      ? 'border-[#ED1C80] bg-pink-50 text-[#ED1C80]'
                      : 'border-stone-200 text-stone-700 hover:border-stone-300'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Credit Card / Stripe</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('paypal')}
                  className={`py-2.5 px-4 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-2 ${
                    paymentMethod === 'paypal'
                      ? 'border-[#ED1C80] bg-pink-50 text-[#ED1C80]'
                      : 'border-stone-200 text-stone-700 hover:border-stone-300'
                  }`}
                >
                  <span className="font-serif italic font-bold">P</span>
                  <span>PayPal</span>
                </button>
              </div>

              {paymentMethod === 'card' ? (
                <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-700 mb-1">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 text-sm font-mono bg-white"
                      />
                      <CreditCard className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-700 mb-1">Expiry Date</label>
                      <input
                        type="text"
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm font-mono bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-700 mb-1">CVC / CVV</label>
                      <input
                        type="text"
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm font-mono bg-white"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 text-center text-xs text-blue-900">
                  <p className="font-bold">Simulated PayPal Checkout</p>
                  <p className="text-[11px] text-blue-700 mt-1">You will receive instant download files immediately after clicking Pay.</p>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 bg-[#ED1C80] hover:bg-[#d41570] text-white rounded-full font-semibold text-sm transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Processing Secure Payment...</span>
                </>
              ) : (
                <>
                  <span>Pay ${subtotal.toFixed(2)} USD & Download</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
