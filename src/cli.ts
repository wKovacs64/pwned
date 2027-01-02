import sourceMapSupport from "source-map-support";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";

import * as apiKey from "./commands/api-key.js";
import * as ba from "./commands/ba.js";
import * as bar from "./commands/bar.js";
import * as bd from "./commands/bd.js";
import * as breach from "./commands/breach.js";
import * as breaches from "./commands/breaches.js";
import * as dc from "./commands/dc.js";
import * as dcd from "./commands/dcd.js";
import * as gdt from "./commands/gdt.js";
import * as lb from "./commands/lb.js";
import * as pa from "./commands/pa.js";
import * as pw from "./commands/pw.js";
import * as sd from "./commands/sd.js";
import * as se from "./commands/se.js";
import * as search from "./commands/search.js";
import * as slbe from "./commands/slbe.js";
import * as slbed from "./commands/slbed.js";
import * as slbwd from "./commands/slbwd.js";
import * as subStatus from "./commands/sub-status.js";
import * as vdt from "./commands/vdt.js";
import { pkg } from "./utils/pkg.js";

sourceMapSupport.install();

void yargs(hideBin(process.argv))
  .command(apiKey)
  .command(ba)
  .command(bar)
  .command(bd)
  .command(breach)
  .command(breaches)
  .command(dc)
  .command(dcd)
  .command(gdt)
  .command(lb)
  .command(pa)
  .command(pw)
  .command(sd)
  .command(se)
  .command(search)
  .command(slbe)
  .command(slbed)
  .command(slbwd)
  .command(subStatus)
  .command(vdt)
  .demandCommand()
  .recommendCommands()
  .strict()
  .wrap(Math.min(100, yargs().terminalWidth()))
  .version(pkg.version)
  .alias("h", "help")
  .alias("v", "version").argv;
