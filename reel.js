// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'She said "text me sorry\n1,000 times"', hookTop: 150, bg: '#0c0506', split: .66, ready: w => !!w.site,
  music: { root: 55, scale: 'major', chords: [0, 5, 1, 4], bpm: 96, lead: 'pluck', seed: 17, pad: .35, drums: .35 }, siteSound: .8,
  async play(r) {
    const s = r.win.site; s.again(); const P = (a) => a.map(([x, y]) => [r.W * x, r.H * y]);
    r.code('sorry.js', `// so I did\nlet sorry = 0;\nwhile (sorry < 1000) {\n  paper.write("sorry", language.next());\n  sorry++;\n}`, 3.6);
    await r.wait(1.8); r.hideHook(.6); await r.wait(3);
    r.code('puppy.js', `// it seems to be a puppy\npaper.onTouch = (x, y) => {\n  words.near(x, y).warmUp();\n};`, 2);
    await r.hover(P([[.36, .30], [.64, .32], [.50, .46], [.34, .56], [.66, .60]]), r.short ? 2.6 : 3.6); await r.hover(P([[.62, .74], [.36, .78], [.28, .22], [.72, .20], [.50, .66]]), r.short ? 1.8 : 3);
    s.flood(); await r.wait(2.4);
    r.code('ask.js', `// be honest with your buttons\nyes.onClick = () => heart.mend();\n\nno.onHover = () => {\n  no.runAway();       // sorry\n};`, 2.4); await r.wait(.6);
    for (let i = 0; i < (r.short ? 3 : 5); i++) { const b = r.$('#no').getBoundingClientRect(); await r.hover([[r.W * .5, r.H * .6], [b.left + b.width / 2, b.top + b.height / 2]], .7); if (i > 4) break; s.dodge(); await r.wait(r.short ? .7 : 1.1); }
    const y = r.$('#yes').getBoundingClientRect(); r.mark('finale'); await r.tap(y.left + y.width / 2, y.top + y.height / 2); await r.wait(.2); await r.full(1.2); await r.wait(r.short ? 5.2 : 6.8); await r.note('Noor,', 'I am sorry. The puppy<br>was not even there.', 'Yours, Sam', r.short ? 2.8 : 3.6); await r.fade(.5);
  }
};
