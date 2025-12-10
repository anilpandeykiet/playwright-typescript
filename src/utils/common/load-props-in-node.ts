import * as fs from "fs";
import * as path from "path";

/**
 * Load environment variables from properties file based on env parameter
 * @param env - Environment value: 'local', 'staging', or 'production'/'prod'
 */
export function loadPropertiesFromFile(env: string): void {
  let propertiesFile: string;

  // Map env values to properties file paths
  // Resolve from project root (where playwright.config.ts is located)
  const projectRoot = path.resolve(__dirname, "../../../");
  switch (env.toLowerCase()) {
    case "local":
      propertiesFile = path.resolve(projectRoot, "src/configs/local.properties");
      break;
    case "staging":
      propertiesFile = path.resolve(projectRoot, "src/configs/ci.staging.properties");
      break;
    case "production":
    case "prod":
      propertiesFile = path.resolve(projectRoot, "src/configs/ci.prod.properties");
      break;
    default:
      throw new Error(
        `Invalid env value: ${env}. Expected 'local', 'staging', or 'production'/'prod'`
      );
  }

  // Check if file exists
  if (!fs.existsSync(propertiesFile)) {
    console.warn(`Properties file not found: ${propertiesFile}`);
    return;
  }

  // Read and parse properties file
  const fileContent = fs.readFileSync(propertiesFile, "utf-8");
  const lines = fileContent.split("\n");

  lines.forEach((line) => {
    // Skip empty lines and comments
    const trimmedLine = line.trim();
    if (!trimmedLine || trimmedLine.startsWith("#")) {
      return;
    }

    // Parse key=value format
    const equalIndex = trimmedLine.indexOf("=");
    if (equalIndex > 0) {
      const key = trimmedLine.substring(0, equalIndex).trim();
      const value = trimmedLine.substring(equalIndex + 1).trim();

      // Set as environment variable if not already set
      if (key && !process.env[key]) {
        process.env[key] = value;
      }
    }
  });
}
