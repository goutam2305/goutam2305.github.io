export const termsVersion = '2026-11-29';
export const termsSections = [
  ['What these terms cover', 'These terms cover only the free beta tools offered for download on this website. Currently that is E-Z Topology. Below, “the free beta tools” means the free tools named here and nothing else.'],
  ['Paid products', 'EasyViewer and OWUI Ultimate are paid products and are not covered by these terms. They are sold on Fab and licensed only through Fab. Nothing here gives permission to use, copy or share EasyViewer, OWUI Ultimate, or any other paid GOUTAM Lab product, for free.'],
  ['Free personal and commercial use', 'You may download, install, use, copy and share the unmodified free beta tools free of charge for personal and commercial work.'],
  ['Permission to modify the software', 'Modifying the free beta tools themselves requires prior consent from GOUTAM Lab. This includes changing their packaged scripts, libraries or installer.'],
  ['Your projects and outputs', 'You may freely change tool settings and edit, use and share your own project files and generated outputs. The restriction on modifying the software does not restrict your creative work.'],
  ['Ownership', 'GOUTAM Lab retains ownership of its software. The free beta tools are free to use; permission to modify them is not granted by this license. Separate notices included with third-party components continue to apply to those components.'],
  ['Beta software', 'The free beta tools are beta software and are provided as is, without warranties to the extent permitted by applicable law. Test on copies and keep backups. Nothing in these terms removes rights that cannot lawfully be excluded.'],
];
export const termsText = `GOUTAM Lab Software Terms\nVersion ${termsVersion}\n\n${termsSections.map(([title, body]) => `${title}\n${body}`).join('\n\n')}\n`;
