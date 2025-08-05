class Config {
  private static instance: Config;
  private currectConfig: Record<string, string> = {};
  private constructor() {}

  public static getInstance(): Config {
    if (!Config.instance) Config.instance = new Config();
    return Config.instance;
  }
  public get(key: string): string | undefined {
    return this.currectConfig[key];
  }
  public set(key: string, value: string) {
    if (key && value) this.currectConfig[key] = value;
  }
  public showAllConfig() {
    console.log("show all config");
    Object.entries(this.currectConfig).forEach(([key, value]) => {
      console.log(`[${key}]= ${value}`);
    });
  }
}
const config = Config.getInstance();
config.set("PORT", "8888");
export { config };
