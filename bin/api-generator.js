#!/usr/bin/env node

const { program } = require("commander");
const { version } = require("../package.json");

program
  .command("generate", { isDefault: true })
  .version(version)
  .description("Generate End-to-end type-safe APIs")
  .option("-i, --input <input>", "api.json 所在路径，默认是项目根目录")
  .option("--auth [auth]", "Authorization header 值（访问受保护的 swagger 地址时使用）")
  .action(function (inputSchema) {
    const options = program.opts();
    const finalSchema = { ...inputSchema, ...options };
    require("../lib")
      .run(finalSchema)
      .catch((err) => {
        console.error("错误：", err);
        process.exit(1);
      });
  });

program.parse(process.argv);
