const sharp = require('sharp');
const fs = require('fs-extra');
const path = require('path');

// 스플래시 스크린 사이즈 정의
const splashScreenSizes = {
  android: [
    {folder: 'drawable-mdpi', width: 321, height: 694},
    {folder: 'drawable-hdpi', width: 481, height: 1041},
    {folder: 'drawable-xhdpi', width: 642, height: 1389},
    {folder: 'drawable-xxhdpi', width: 963, height: 2083},
    {folder: 'drawable-xxxhdpi', width: 1284, height: 2778},
  ],
  ios: [
    {name: 'splash', width: 321, height: 694},
    {name: 'splash@2x', width: 642, height: 1389},
    {name: 'splash@3x', width: 963, height: 2083},
  ],
};

// 스플래시 스크린 생성 함수
async function generateSplashScreens(inputImagePath, outputDir) {
  try {
    // 출력 디렉토리 초기화
    await fs.ensureDir(outputDir);
    const androidDir = path.join(outputDir, 'android');
    const iosDir = path.join(outputDir, 'ios');
    await fs.ensureDir(androidDir);
    await fs.ensureDir(iosDir);

    // 입력 이미지를 PNG로 변환
    const convertedImagePath = path.join(outputDir, 'splash.png');
    await sharp(inputImagePath).png().toFile(convertedImagePath);

    // Android 스플래시 스크린 생성
    console.log('Generating Android splash screens...');
    for (const {folder, width, height} of splashScreenSizes.android) {
      const folderPath = path.join(androidDir, folder);
      await fs.ensureDir(folderPath);
      const outputFilePath = path.join(folderPath, `splash.png`);
      await sharp(convertedImagePath)
        .resize(width, height, {
          fit: 'contain',
          background: {r: 255, g: 255, b: 255, alpha: 1},
        })
        .toFile(outputFilePath);
    }

    // iOS 스플래시 스크린 생성
    console.log('Generating iOS splash screens...');
    for (const {name, width, height} of splashScreenSizes.ios) {
      const outputFilePath = path.join(iosDir, `${name}.png`);
      await sharp(convertedImagePath)
        .resize(width, height, {
          fit: 'contain',
          background: {r: 255, g: 255, b: 255, alpha: 1},
        })
        .toFile(outputFilePath);
    }

    console.log('Splash screens generated successfully in:', outputDir);
  } catch (error) {
    console.error('Error generating splash screens:', error);
  }
}

// 스크립트 실행 예제
const inputImagePath = __dirname + '/../_files/splash.png'; // 입력 이미지 경로 (1284x2778 권장)
const outputDir = __dirname + '/output-splash-screens'; // 출력 디렉토리 경로

if (!fs.existsSync(inputImagePath)) {
  console.error(
    'Input image not found. Please provide a valid image at:',
    inputImagePath,
  );
  process.exit(1);
}

generateSplashScreens(inputImagePath, outputDir);
