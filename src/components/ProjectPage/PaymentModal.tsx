import React, { useState } from 'react';
import { X, Shield, CheckCircle, CreditCard, Lock, Award, Zap, Star } from 'lucide-react';
import Button from '../UI/Button';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectData: any;
  totalAmount: number;
  initialDeposit: number;
  selectedPocDetails?: any;
  onPaymentSuccess: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  projectData,
  totalAmount,
  initialDeposit,
  selectedPocDetails,
  onPaymentSuccess
}) => {
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    if (!acceptedTerms) {
      alert('Por favor acepta los Términos y Condiciones para continuar.');
      return;
    }

    setIsProcessing(true);

    // Simulate redirecting to Stripe
    await new Promise(resolve => setTimeout(resolve, 1500));

    // In a real implementation, this would redirect to Stripe Checkout
    // window.location.href = stripeCheckoutUrl;

    // For now, simulate successful payment
    onPaymentSuccess();
    // Don't call onClose() here - let parent component handle it
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Pago Seguro</h2>
              <p className="text-gray-600">Inicia tu proyecto con confianza</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
          {/* Left Column - Project Details */}
          <div className="space-y-6">
            {/* Project Summary */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-4 text-lg">{projectData.title}</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Alcance del Proyecto:</span>
                  <span className="font-medium text-emerald-600">{projectData.tokens}M ZLT</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Valor de Tokens:</span>
                  <span className="font-medium">${(projectData.tokens * 10).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Bounty del Desarrollador:</span>
                  <span className="font-medium">${projectData.bounty.toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
                  <span className="font-semibold text-gray-900">Valor Total:</span>
                  <span className="font-bold text-xl text-gray-900">${totalAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Selected Developer */}
            {selectedPocDetails && (
              <div className="bg-emerald-50 border-2 border-emerald-200 p-6 rounded-xl">
                <h4 className="font-semibold text-emerald-900 mb-4 flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Tu Desarrollador Seleccionado
                </h4>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                    {selectedPocDetails.encryptedName?.charAt(0) || 'D'}
                  </div>
                  <div className="flex-1">
                    <h5 className="font-semibold text-emerald-900">{selectedPocDetails.encryptedName}</h5>
                    <p className="text-sm text-emerald-700">{selectedPocDetails.location}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < Math.floor(selectedPocDetails.rating || 0)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-xs text-emerald-700 ml-1">{selectedPocDetails.rating}</span>
                      </div>
                      <span className="text-xs text-emerald-600">{selectedPocDetails.experience}</span>
                    </div>
                    {selectedPocDetails.technologies && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {selectedPocDetails.technologies.slice(0, 3).map((tech: string, idx: number) => (
                          <span key={idx} className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* What You Get */}
            <div className="bg-emerald-50 p-6 rounded-xl">
              <h4 className="font-semibold text-emerald-900 mb-4 flex items-center">
                <Award className="h-5 w-5 mr-2" />
                Lo Que Recibes
              </h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium text-emerald-800">Múltiples Soluciones PoC</span>
                    <p className="text-emerald-700 text-sm">Ve 3-5 enfoques diferentes antes de elegir</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium text-emerald-800">Desarrolladores LATAM Pre-verificados</span>
                    <p className="text-emerald-700 text-sm">Solo profesionales verificados en GitHub</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium text-emerald-800">Desarrollo Asistido por IA</span>
                    <p className="text-emerald-700 text-sm">Mayor productividad y calidad</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium text-emerald-800">Garantía de Calidad</span>
                    <p className="text-emerald-700 text-sm">Revisión experta y QA incluido</p>
                  </div>
                </div>
              </div>
            </div>

            {/* What Happens Next */}
            <div className="bg-blue-50 p-6 rounded-xl">
              <h4 className="font-semibold text-blue-900 mb-4 flex items-center">
                <Zap className="h-5 w-5 mr-2" />
                ¿Qué Sucede Después?
              </h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">1</div>
                  <div>
                    <span className="font-medium text-blue-800">Pago Procesado</span>
                    <p className="text-blue-700 text-sm">Pago seguro vía Stripe, proyecto activado al instante</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">2</div>
                  <div>
                    <span className="font-medium text-blue-800">Desarrollador Confirmado</span>
                    <p className="text-blue-700 text-sm">{selectedPocDetails ? selectedPocDetails.encryptedName : 'Tu desarrollador seleccionado'} recibe los detalles y comienza el desarrollo completo</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">3</div>
                  <div>
                    <span className="font-medium text-blue-800">Desarrollo por Hitos</span>
                    <p className="text-blue-700 text-sm">Rastrea el progreso a través de hitos definidos con actualizaciones regulares</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">4</div>
                  <div>
                    <span className="font-medium text-blue-800">Entrega de Calidad</span>
                    <p className="text-blue-700 text-sm">Revisa, aprueba hitos y libera pagos a medida que se completa el trabajo</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Money Back Guarantee */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <div className="flex items-center space-x-3">
                <Award className="h-6 w-6 text-green-600" />
                <div>
                  <span className="font-semibold text-green-800">Garantía de Devolución de 30 Días</span>
                  <p className="text-green-700 text-sm">Reembolso completo si no estás satisfecho con la calidad del PoC</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Payment Summary & Stripe Redirect */}
          <div className="space-y-6">
            {/* Stripe Branding */}
            <div className="text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <span className="text-gray-600 font-medium">Procesado por</span>
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Stripe_Logo%2C_revised_2016.svg/2560px-Stripe_Logo%2C_revised_2016.svg.png"
                  alt="Stripe"
                  className="h-8"
                />
              </div>
              <p className="text-sm text-gray-500">
                Confiado por millones de negocios en todo el mundo
              </p>
            </div>

            {/* Payment Method Info */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Métodos de Pago Aceptados</h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <CreditCard className="h-6 w-6 text-gray-600" />
                  <div className="flex-1">
                    <span className="font-medium text-gray-900 block">Tarjetas de Crédito/Débito</span>
                    <div className="flex items-center space-x-3 mt-2">
                      <img src="https://js.stripe.com/v3/fingerprinted/img/visa-729c05c240c4bdb47b03ac81d9945bfe.svg" alt="Visa" className="h-6" />
                      <img src="https://js.stripe.com/v3/fingerprinted/img/mastercard-4d8844094130711885b5e41b28c9848f.svg" alt="Mastercard" className="h-6" />
                      <img src="https://js.stripe.com/v3/fingerprinted/img/amex-a49b82f46c5cd6a96a6e418a6ca1717c.svg" alt="Amex" className="h-6" />
                      <img src="https://js.stripe.com/v3/fingerprinted/img/discover-ac52cd46f89fa40a29a0bfb954e33173.svg" alt="Discover" className="h-6" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Features */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h4 className="font-semibold text-blue-900 mb-4 flex items-center">
                <Lock className="h-5 w-5 mr-2" />
                Seguridad de Nivel Bancario
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    <Shield className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-medium text-blue-800 text-sm">SSL 256-bit</span>
                    <p className="text-blue-700 text-xs">Encriptación</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-medium text-blue-800 text-sm">PCI DSS</span>
                    <p className="text-blue-700 text-xs">Certificado</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    <Lock className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-medium text-blue-800 text-sm">Procesamiento</span>
                    <p className="text-blue-700 text-xs">Seguro</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-medium text-blue-800 text-sm">Protección</span>
                    <p className="text-blue-700 text-xs">Anti-fraude</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Summary */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Resumen de Pago</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Tokens del Proyecto ({projectData.tokens}M ZLT):</span>
                  <span className="font-medium">${(projectData.tokens * 10).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Bounty del Desarrollador:</span>
                  <span className="font-medium">${projectData.bounty.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Tarifa de Plataforma (15%):</span>
                  <span className="font-medium">${Math.round(projectData.bounty * 0.15).toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-300 pt-3 flex justify-between items-center">
                  <span className="font-semibold text-gray-900">Valor Total del Proyecto:</span>
                  <span className="font-bold text-xl text-gray-900">${totalAmount.toLocaleString()}</span>
                </div>

                <div className="bg-emerald-100 p-4 rounded-lg border-2 border-emerald-200 mt-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-bold text-emerald-800">Pagar Hoy (Depósito 3%):</span>
                      <p className="text-emerald-700 text-xs">El resto se paga al completar hitos</p>
                    </div>
                    <span className="font-bold text-2xl text-emerald-600">${initialDeposit}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Términos y Condiciones</h4>
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500 mt-1"
                />
                <div className="text-sm text-gray-700">
                  Acepto los{' '}
                  <a href="/terms" target="_blank" className="text-emerald-600 hover:underline font-medium">
                    Términos y Condiciones
                  </a>{' '}
                  y la{' '}
                  <a href="/privacy" target="_blank" className="text-emerald-600 hover:underline font-medium">
                    Política de Privacidad
                  </a>. Entiendo que este es un depósito del 3% y el monto restante se pagará al completar los hitos.
                </div>
              </label>
            </div>

            {/* Payment Button */}
            <Button
              variant="primary"
              size="lg"
              className="w-full h-14 text-lg font-semibold"
              onClick={handlePayment}
              disabled={!acceptedTerms || isProcessing}
              icon={isProcessing ? undefined : Shield}
            >
              {isProcessing ? (
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Redirigiendo a Stripe...</span>
                </div>
              ) : (
                `Pagar $${initialDeposit} con Stripe`
              )}
            </Button>

            {/* Info Text */}
            <p className="text-xs text-center text-gray-500">
              Serás redirigido a Stripe para completar tu pago de forma segura. No almacenamos información de tu tarjeta.
            </p>

            {/* Trust Indicators */}
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Lock className="h-4 w-4" />
                  <span>Seguro</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Shield className="h-4 w-4" />
                  <span>Protegido</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Award className="h-4 w-4" />
                  <span>Garantizado</span>
                </div>
              </div>
              <p className="text-xs text-gray-400">
                Tu información de pago está encriptada y segura
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
