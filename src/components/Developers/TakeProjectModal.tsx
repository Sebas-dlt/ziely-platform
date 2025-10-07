import React, { useState, useEffect } from 'react';
import { X, Clock, Upload, Link, Image, CheckCircle, AlertTriangle, Users, Target, DollarSign, Zap } from 'lucide-react';
import Button from '../UI/Button';

interface TakeProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: any;
}

const TakeProjectModal: React.FC<TakeProjectModalProps> = ({ isOpen, onClose, project }) => {
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const [timerStarted, setTimerStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20 * 60); // 20 minutes in seconds
  const [pocUrl, setPocUrl] = useState('');
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen || !timerStarted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, timerStarted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleTimeUp = () => {
    if (!isSubmitted) {
      alert('Time is up! Your PoC submission window has closed.');
      onClose();
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedImages(prev => [...prev, ...files]);
  };

  const removeImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!pocUrl && uploadedImages.length === 0) {
      alert('Please provide either a PoC URL or upload at least one image.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  const handleClose = () => {
    setShowDisclaimer(true);
    setTimerStarted(false);
    setTimeLeft(20 * 60);
    setPocUrl('');
    setUploadedImages([]);
    setIsSubmitted(false);
    setIsSubmitting(false);
    onClose();
  };

  const handleAcceptChallenge = () => {
    setShowDisclaimer(false);
    setTimerStarted(true);
  };

  if (!isOpen || !project) return null;

  const timePercentage = ((20 * 60 - timeLeft) / (20 * 60)) * 100;
  const isTimeRunningOut = timeLeft < 5 * 60; // Less than 5 minutes
  const canSubmit = (pocUrl.trim() || uploadedImages.length > 0) && !isSubmitted && timeLeft > 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{showDisclaimer ? 'Confirmación del Reto' : 'Enviar Tu PoC'}</h2>
              <p className="text-gray-600">{project.title}</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Disclaimer Screen */}
        {showDisclaimer ? (
          <div className="p-6">
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
              <div className="flex items-start space-x-3 mb-4">
                <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-red-900 mb-2">
                    ⚠️ IMPORTANTE: Lee Antes de Continuar
                  </h3>
                  <p className="text-red-800 text-sm leading-relaxed">
                    Al aceptar este reto, el cronómetro de <strong>20 minutos</strong> comenzará inmediatamente.
                    No podrás pausar ni detener el tiempo. Tu reputación como desarrollador está en juego.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="bg-yellow-50 p-4 rounded-xl">
                <h4 className="font-semibold text-yellow-900 mb-2 flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Compromiso de Tiempo
                </h4>
                <ul className="space-y-2 text-sm text-yellow-800">
                  <li className="flex items-start space-x-2">
                    <span className="text-yellow-600 font-bold mt-0.5">•</span>
                    <span>Tienes exactamente <strong>20 minutos</strong> para crear y enviar tu PoC</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-yellow-600 font-bold mt-0.5">•</span>
                    <span>El cronómetro NO se puede pausar una vez iniciado</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-yellow-600 font-bold mt-0.5">•</span>
                    <span>Si el tiempo se agota sin enviar, tu propuesta NO será considerada</span>
                  </li>
                </ul>
              </div>

              <div className="bg-purple-50 p-4 rounded-xl">
                <h4 className="font-semibold text-purple-900 mb-2 flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Impacto en Tu Reputación
                </h4>
                <ul className="space-y-2 text-sm text-purple-800">
                  <li className="flex items-start space-x-2">
                    <span className="text-purple-600 font-bold mt-0.5">•</span>
                    <span>Aceptar y no completar <strong>afecta negativamente</strong> tu perfil</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-purple-600 font-bold mt-0.5">•</span>
                    <span>Los clientes verán tu tasa de completitud en proyectos futuros</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-purple-600 font-bold mt-0.5">•</span>
                    <span>Múltiples abandonos pueden resultar en suspensión temporal</span>
                  </li>
                </ul>
              </div>

              <div className="bg-emerald-50 p-4 rounded-xl">
                <h4 className="font-semibold text-emerald-900 mb-2 flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Qué Necesitas Preparar
                </h4>
                <ul className="space-y-2 text-sm text-emerald-800">
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                    <span>Un diseño UI/UX básico o mockup que demuestre tu enfoque</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                    <span>URL de demo en vivo, Figma, CodePen, o capturas de pantalla</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                    <span>Evidencia clara de que entiendes los requisitos del proyecto</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl mb-6">
              <h4 className="font-semibold text-blue-900 mb-2">Resumen del Proyecto</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-blue-600" />
                  <span className="text-blue-800">
                    <strong>${project.bounty.toLocaleString()}</strong> recompensa
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Target className="h-4 w-4 text-blue-600" />
                  <span className="text-blue-800">
                    <strong>{project.tokens} ZLT</strong> tokens
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-blue-600" />
                  <span className="text-blue-800">
                    <strong>{project.developersApplied}/{project.maxDevelopers}</strong> compitiendo
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={handleClose}
              >
                Cancelar
              </Button>
              <Button
                variant="primary"
                onClick={handleAcceptChallenge}
                icon={Zap}
                iconPosition="right"
                className="bg-red-600 hover:bg-red-700"
              >
                Acepto el Reto - Iniciar Cronómetro
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* Timer */}
            <div className="px-6 py-4 bg-gray-50">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Clock className={`h-5 w-5 ${isTimeRunningOut ? 'text-red-500' : 'text-emerald-500'}`} />
              <span className="font-medium text-gray-700">Tiempo Restante</span>
            </div>
            <span className={`text-2xl font-bold ${isTimeRunningOut ? 'text-red-500' : 'text-emerald-500'}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-1000 ${
                isTimeRunningOut ? 'bg-red-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${100 - timePercentage}%` }}
            ></div>
          </div>
          {isTimeRunningOut && (
            <div className="flex items-center space-x-2 mt-2 text-red-600">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm font-medium">¡Apúrate! Quedan menos de 5 minutos</span>
            </div>
          )}
        </div>

        {!isSubmitted ? (
          <div className="p-6">
            {/* Full Project Brief */}
            <div className="mb-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Brief Completo del Proyecto</h3>

              {/* Project Description */}
              <div className="bg-emerald-50 p-4 rounded-xl">
                <h4 className="font-semibold text-emerald-900 mb-2">Descripción</h4>
                <p className="text-emerald-800 text-sm">{project.description}</p>
              </div>

              {/* Technologies */}
              <div className="bg-purple-50 p-4 rounded-xl">
                <h4 className="font-semibold text-purple-900 mb-2">Stack Tecnológico</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech: string, index: number) => (
                    <span key={index} className="px-2 py-1 bg-white text-purple-700 rounded text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* All Requirements */}
              <div className="bg-gray-50 p-4 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-3">Requisitos Completos</h4>
                <div className="space-y-2">
                  {project.requirements.map((req: string, index: number) => (
                    <div key={index} className="flex items-start space-x-2 bg-white p-2 rounded text-sm">
                      <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Info */}
              <div className="bg-blue-50 p-4 rounded-xl">
                <h4 className="font-semibold text-blue-900 mb-2">Información del Proyecto</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-blue-700">Cliente:</span>
                    <span className="font-semibold text-blue-900 ml-2">{project.client}</span>
                  </div>
                  <div>
                    <span className="text-blue-700">Complejidad:</span>
                    <span className="font-semibold text-blue-900 ml-2">{project.complexity}</span>
                  </div>
                  <div>
                    <span className="text-blue-700">Duración Estimada:</span>
                    <span className="font-semibold text-blue-900 ml-2">{project.estimatedDuration}</span>
                  </div>
                  <div>
                    <span className="text-blue-700">Rating del Cliente:</span>
                    <span className="font-semibold text-blue-900 ml-2">⭐ {project.clientRating}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Summary */}
            <div className="bg-blue-50 p-4 rounded-xl mb-6">
              <h3 className="font-semibold text-blue-900 mb-2">Resumen del Proyecto</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-blue-600" />
                  <span className="text-blue-800">
                    <strong>${project.bounty.toLocaleString()}</strong> recompensa
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Target className="h-4 w-4 text-blue-600" />
                  <span className="text-blue-800">
                    <strong>{project.tokens} ZLT</strong> tokens
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-blue-600" />
                  <span className="text-blue-800">
                    <strong>{project.developersApplied + 1}/{project.maxDevelopers}</strong> compitiendo
                  </span>
                </div>
              </div>
            </div>

            {/* Competition Info */}
            <div className="bg-yellow-50 p-4 rounded-xl mb-6">
              <div className="flex items-start space-x-3">
                <Zap className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-yellow-900 mb-1">Modo Competencia Activo</h4>
                  <p className="text-sm text-yellow-800">
                    Estás compitiendo con {project.developersApplied} otros desarrolladores.
                    El cliente revisará todos los PoCs y seleccionará el mejor para proceder con el proyecto completo.
                  </p>
                </div>
              </div>
            </div>

            {/* PoC URL */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                PoC URL (Figma, CodePen, Live Demo, etc.)
              </label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="url"
                  value={pocUrl}
                  onChange={(e) => setPocUrl(e.target.value)}
                  placeholder="https://figma.com/tu-diseno o https://tu-demo.com"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Comparte un enlace a tu prototipo interactivo, diseño o demo en vivo
              </p>
            </div>

            {/* Image Upload */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Capturas de Pantalla/Mockups del UI
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-emerald-400 transition-colors">
                <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600 mb-2">
                  Sube capturas de pantalla de tu diseño UI o mockups
                </p>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label
                  htmlFor="image-upload"
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer"
                >
                  Seleccionar Imágenes
                </label>
              </div>

              {/* Uploaded Images */}
              {uploadedImages.length > 0 && (
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {uploadedImages.map((file, index) => (
                    <div key={index} className="relative group">
                      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                        <Image className="h-8 w-8 text-gray-400" />
                      </div>
                      <p className="text-xs text-gray-600 mt-1 truncate">{file.name}</p>
                      <button
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Requirements Checklist */}
            <div className="bg-gray-50 p-4 rounded-xl mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">Requisitos del PoC</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <CheckCircle className={`h-4 w-4 ${pocUrl || uploadedImages.length > 0 ? 'text-emerald-500' : 'text-gray-300'}`} />
                  <span className={pocUrl || uploadedImages.length > 0 ? 'text-gray-700' : 'text-gray-500'}>
                    Proporciona una URL del PoC o sube imágenes del UI
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500" />
                  <span className="text-gray-700">Muestra comprensión de los requisitos del proyecto</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500" />
                  <span className="text-gray-700">Demuestra tu enfoque técnico</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500" />
                  <span className="text-gray-700">Envía dentro del límite de 20 minutos</span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                <strong>Consejo:</strong> Enfócate en mostrar tu comprensión de los requisitos y tu enfoque técnico.
              </div>
              <Button
                variant="primary"
                onClick={handleSubmit}
                disabled={!canSubmit || isSubmitting}
                icon={isSubmitting ? undefined : CheckCircle}
                className="min-w-[120px]"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar PoC'}
              </Button>
            </div>
          </div>
        ) : (
          /* Success State */
          <div className="p-6 text-center">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              ¡PoC Enviado Exitosamente!
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Tu Prueba de Concepto ha sido enviada al cliente.
              Serás notificado en 24 horas si eres seleccionado para el proyecto completo.
            </p>
            
            <div className="bg-emerald-50 p-4 rounded-xl mb-6">
              <h4 className="font-semibold text-emerald-900 mb-2">¿Qué sucede después?</h4>
              <div className="space-y-2 text-sm text-emerald-800">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>El cliente revisa todos los PoCs enviados</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>El desarrollador seleccionado es notificado</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span>El proyecto comienza con pago completo</span>
                </div>
              </div>
            </div>

            <Button
              variant="primary"
              onClick={handleClose}
              className="w-full"
            >
              Volver al Tablero de Proyectos
            </Button>
          </div>
        )}
        </>
        )}
      </div>
    </div>
  );
};

export default TakeProjectModal;