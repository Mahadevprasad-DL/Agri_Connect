import React, { useState } from 'react';
import { CreditCard, Smartphone, Building, ArrowLeft, CheckCircle } from 'lucide-react';
import { subscriptionBoxes } from '../data/mockData';
import { useAppContext } from '../contexts/AppContext';

interface PaymentPageProps {
  paymentData: any;
  onPageChange: (page: string) => void;
}

export function PaymentPage({ paymentData, onPageChange }: PaymentPageProps) {
  const { state, dispatch } = useAppContext();
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const getOrderDetails = () => {
    if (paymentData.type === 'subscription') {
      const box = subscriptionBoxes.find(b => b.id === paymentData.itemId);
      return {
        type: 'Subscription',
        items: box ? [box] : [],
        total: box ? box.price : 0,
        title: box ? box.name : 'Unknown Box'
      };
    } else if (paymentData.type === 'cart') {
      const total = paymentData.items.reduce((sum: number, item: any) => sum + (item.product.price * item.quantity), 0);
      return {
        type: 'Cart Purchase',
        items: paymentData.items,
        total,
        title: `${paymentData.items.length} items`
      };
    }
    return { type: '', items: [], total: 0, title: '' };
  };

  const orderDetails = getOrderDetails();

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Clear cart if it was a cart purchase
      if (paymentData.type === 'cart') {
        dispatch({ type: 'CLEAR_CART' });
      }
      
      // Redirect to home after success
      setTimeout(() => {
        onPageChange('home');
      }, 3000);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Payment Successful!</h1>
            <p className="text-gray-600 mb-6">
              Your {orderDetails.type.toLowerCase()} has been confirmed. You'll receive a confirmation email shortly.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="text-sm text-gray-600 mb-1">Order Total</div>
              <div className="text-2xl font-bold text-green-600">₹{orderDetails.total}</div>
            </div>
            <p className="text-sm text-gray-500">
              Redirecting to home page...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={() => onPageChange(paymentData.type === 'cart' ? 'cart' : 'subscription')}
            className="flex items-center text-green-600 hover:text-green-700 transition-colors mr-4"
          >
            <ArrowLeft className="h-5 w-5 mr-1" />
            Back
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Payment</h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {paymentData.type === 'subscription' ? (
                <div className="flex items-center space-x-4">
                  <img
                    src={orderDetails.items[0]?.image}
                    alt={orderDetails.items[0]?.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{orderDetails.items[0]?.name}</h3>
                    <p className="text-sm text-gray-600">Weekly Subscription</p>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900">₹{orderDetails.items[0]?.price}</div>
                    <div className="text-sm text-gray-600">per week</div>
                  </div>
                </div>
              ) : (
                orderDetails.items.map((item: any) => (
                  <div key={item.product.id} className="flex items-center space-x-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{item.product.name}</h3>
                      <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">₹{(item.product.price * item.quantity).toFixed(2)}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            <div className="border-t pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount</span>
                <span className="text-green-600">₹{orderDetails.total}</span>
              </div>
              {paymentData.type === 'subscription' && (
                <p className="text-sm text-gray-600 mt-2">
                  Recurring weekly payment. Cancel anytime.
                </p>
              )}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Method</h2>
            
            <div className="space-y-4 mb-6">
              <div
                className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedPayment === 'card' ? 'border-green-500 bg-green-50' : 'border-gray-200'
                }`}
                onClick={() => setSelectedPayment('card')}
              >
                <div className="flex items-center space-x-3">
                  <CreditCard className="h-6 w-6 text-gray-600" />
                  <div>
                    <div className="font-medium text-gray-900">Credit/Debit Card</div>
                    <div className="text-sm text-gray-600">Visa, Mastercard, RuPay</div>
                  </div>
                </div>
              </div>

              <div
                className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedPayment === 'upi' ? 'border-green-500 bg-green-50' : 'border-gray-200'
                }`}
                onClick={() => setSelectedPayment('upi')}
              >
                <div className="flex items-center space-x-3">
                  <Smartphone className="h-6 w-6 text-gray-600" />
                  <div>
                    <div className="font-medium text-gray-900">UPI Payment</div>
                    <div className="text-sm text-gray-600">GPay, PhonePe, Paytm</div>
                  </div>
                </div>
              </div>

              <div
                className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedPayment === 'netbanking' ? 'border-green-500 bg-green-50' : 'border-gray-200'
                }`}
                onClick={() => setSelectedPayment('netbanking')}
              >
                <div className="flex items-center space-x-3">
                  <Building className="h-6 w-6 text-gray-600" />
                  <div>
                    <div className="font-medium text-gray-900">Net Banking</div>
                    <div className="text-sm text-gray-600">All major banks</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Form */}
            {selectedPayment === 'card' && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}

            {selectedPayment === 'upi' && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    UPI ID
                  </label>
                  <input
                    type="text"
                    placeholder="yourname@upi"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}

            {selectedPayment === 'netbanking' && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Bank
                  </label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent">
                    <option>State Bank of India</option>
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>Axis Bank</option>
                    <option>Punjab National Bank</option>
                  </select>
                </div>
              </div>
            )}

            <button
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                `Pay ₹${orderDetails.total}`
              )}
            </button>

            <div className="mt-4 text-center text-sm text-gray-600">
              <p>🔒 Your payment information is secure and encrypted</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}