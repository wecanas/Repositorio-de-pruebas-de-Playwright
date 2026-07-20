const reporter = require('cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

const jsonPath = path.join(__dirname, 'test-results/cucumber-report.json');
const outputDir = path.join(__dirname, 'test-results');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

if (fs.existsSync(jsonPath)) {
  const options = {
    theme: 'bootstrap',
    jsonFile: jsonPath,
    output: path.join(outputDir, 'index.html'),
    reportSuiteAsScenarios: true,
    scenarioTimestamp: true,
    launchReport: false,
    metadata: {
      'App Version': '1.0.0',
      'Test Environment': 'Development',
      'Browser': 'Chromium',
      'Platform': process.platform,
      'Executed': 'GitHub Actions'
    }
  };

  try {
    reporter.generate(options);
    console.log('✅ Reporte generado en: test-results/index.html');
  } catch (err) {
    console.error('❌ Error al generar el reporte:', err.message);
  }
} else {
  console.warn('⚠️ No se pudo generar el reporte: El archivo JSON no existe (probablemente los tests fallaron antes de iniciar).');
}
