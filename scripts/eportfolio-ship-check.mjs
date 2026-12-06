// Run before publishing /eportfolio:  pnpm ship-check
// Fails while any placeholder, assumed file, or unapproved text is still on the page.
import { unresolved } from '../src/content/eportfolio.ts';

const open = unresolved();
if (open.length === 0) {
  console.log('ePortfolio: nothing unconfirmed. Ready to ship.');
} else {
  console.error(`ePortfolio: ${open.length} item(s) still unconfirmed:`);
  for (const u of open) console.error(`  - ${u.where}: ${u.what}`);
  process.exit(1);
}
