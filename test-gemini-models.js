// Script para probar qué modelos de Gemini están disponibles con tu API key
import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = 'AIzaSyDps0I_b2zmDwlG-BMEGVZ6QLPQ9vp_ymE'; // Reemplaza con tu API key real

async function listAndTestModels() {
  console.log('🔍 Probando modelos de Gemini...\n');
  
  const genAI = new GoogleGenerativeAI(API_KEY);
  
  // Primero intentemos listar modelos disponibles
  console.log('📋 Intentando listar modelos disponibles...\n');
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models?key=${API_KEY}`
    );
    const data = await response.json();
    
    if (data.models) {
      console.log(`✅ Encontrados ${data.models.length} modelos:\n`);
      data.models.forEach(model => {
        console.log(`   📦 ${model.name}`);
      });
      console.log('\n');
    } else {
      console.log('⚠️  No se pudieron listar los modelos');
      console.log('Respuesta:', JSON.stringify(data, null, 2));
    }
  } catch (error) {
    console.log('❌ Error al listar modelos:', error.message);
  }
  
  console.log('\n🧪 Probando modelos individualmente...\n');
  
  // Modelos comunes a probar
  const modelsToTest = [
    'gemini-pro',
    'gemini-1.5-pro',
    'gemini-1.5-flash',
    'gemini-1.5-pro-latest',
    'gemini-1.5-flash-latest',
    'models/gemini-pro',
    'models/gemini-1.5-pro',
    'models/gemini-1.5-flash',
    'models/gemini-1.5-pro-latest',
    'models/gemini-1.5-flash-latest',
  ];

  for (const modelName of modelsToTest) {
    try {
      console.log(`\n📝 Probando: ${modelName}`);
      const model = genAI.getGenerativeModel({ model: modelName });
      
      const result = await model.generateContent('Hello');
      const response = await result.response;
      const text = response.text();
      
      console.log(`✅ FUNCIONA: ${modelName}`);
      console.log(`   Respuesta: ${text.substring(0, 50)}...`);
      
    } catch (error) {
      if (error.message.includes('404')) {
        console.log(`❌ NO DISPONIBLE: ${modelName}`);
        console.log(`   Razón: ${error.message.substring(0, 150)}`);
      } else if (error.message.includes('API_KEY_INVALID')) {
        console.log(`🔑 ERROR DE API KEY (verifica tu .env)`);
        break;
      } else if (error.message.includes('PERMISSION_DENIED')) {
        console.log(`⛔ PERMISO DENEGADO: ${modelName}`);
        console.log(`   Tu API key necesita habilitar la "Generative Language API" en Google Cloud Console`);
        console.log(`   👉 https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com`);
        break;
      } else {
        console.log(`⚠️  ERROR: ${modelName}`);
        console.log(`   Mensaje: ${error.message}`);
      }
    }
  }
  
  console.log('\n\n✅ Prueba completada');
}

listAndTestModels().catch(console.error);
