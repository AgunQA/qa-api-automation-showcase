import fs from 'node:fs';
import path from 'node:path';

type ShowcaseConfig = {
  app_version: string;
  rest: { payment_service: { host: string } };
  auth: { device_uiid: string; access_token: string };
};

function loadConfig(): ShowcaseConfig {
  const configPath = path.join(process.cwd(), 'config.json');
  const examplePath = path.join(process.cwd(), 'config.example.json');
  const file = fs.existsSync(configPath) ? configPath : examplePath;
  return JSON.parse(fs.readFileSync(file, 'utf8')) as ShowcaseConfig;
}

const config = loadConfig();

export const paymentBaseURL = config.rest.payment_service.host;
export const appVersion = config.app_version;
export const deviceUiid = config.auth.device_uiid;
export const accessToken = config.auth.access_token;
