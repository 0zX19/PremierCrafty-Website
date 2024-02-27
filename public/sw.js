if (!self.define) {
  let e,
    i = {};
  const a = (a, c) => (
    (a = new URL(a + ".js", c).href),
    i[a] ||
      new Promise((i) => {
        if ("document" in self) {
          const e = document.createElement("script");
          (e.src = a), (e.onload = i), document.head.appendChild(e);
        } else (e = a), importScripts(a), i();
      }).then(() => {
        let e = i[a];
        if (!e) throw new Error(`Module ${a} didn’t register its module`);
        return e;
      })
  );
  self.define = (c, n) => {
    const s =
      e ||
      ("document" in self ? document.currentScript.src : "") ||
      location.href;
    if (i[s]) return;
    let r = {};
    const d = (e) => a(e, s),
      f = { module: { uri: s }, exports: r, require: d };
    i[s] = Promise.all(c.map((e) => f[e] || d(e))).then((e) => (n(...e), r));
  };
}
define(["./workbox-07a7b4f2"], function (e) {
  "use strict";
  importScripts(),
    self.skipWaiting(),
    e.clientsClaim(),
    e.precacheAndRoute(
      [
        {
          url: "/_next/static/chunks/0c428ae2-8e038c9c594c5e2f.js",
          revision: "8e038c9c594c5e2f",
        },
        {
          url: "/_next/static/chunks/426-f17097ae073f39ee.js",
          revision: "f17097ae073f39ee",
        },
        {
          url: "/_next/static/chunks/459-38a4ebd6a658caf8.js",
          revision: "38a4ebd6a658caf8",
        },
        {
          url: "/_next/static/chunks/468-5a88059e0c8a3460.js",
          revision: "5a88059e0c8a3460",
        },
        {
          url: "/_next/static/chunks/framework-caa50651a91d07b1.js",
          revision: "caa50651a91d07b1",
        },
        {
          url: "/_next/static/chunks/main-04c81f14224f5c22.js",
          revision: "04c81f14224f5c22",
        },
        {
          url: "/_next/static/chunks/pages/404-fb79a497fcf923be.js",
          revision: "fb79a497fcf923be",
        },
        {
          url: "/_next/static/chunks/pages/500-c180168a0da6f64d.js",
          revision: "c180168a0da6f64d",
        },
        {
          url: "/_next/static/chunks/pages/FAQs-9a5b89fa182d2d1a.js",
          revision: "9a5b89fa182d2d1a",
        },
        {
          url: "/_next/static/chunks/pages/Type-5e81d3e0d63c6e34.js",
          revision: "5e81d3e0d63c6e34",
        },
        {
          url: "/_next/static/chunks/pages/_app-507c5d43282c94c4.js",
          revision: "507c5d43282c94c4",
        },
        {
          url: "/_next/static/chunks/pages/_error-e4f561a102d9bb14.js",
          revision: "e4f561a102d9bb14",
        },
        {
          url: "/_next/static/chunks/pages/aboutcrafty-57d9c33dad13eea1.js",
          revision: "57d9c33dad13eea1",
        },
        {
          url: "/_next/static/chunks/pages/botcathy-29eac89b364cbbc8.js",
          revision: "29eac89b364cbbc8",
        },
        {
          url: "/_next/static/chunks/pages/contactus-82edd79c7896fd78.js",
          revision: "82edd79c7896fd78",
        },
        {
          url: "/_next/static/chunks/pages/feedback-dc0a62d1f0c21e0d.js",
          revision: "dc0a62d1f0c21e0d",
        },
        {
          url: "/_next/static/chunks/pages/gallery-a9565bc049ca507b.js",
          revision: "a9565bc049ca507b",
        },
        {
          url: "/_next/static/chunks/pages/index-4f54a36d1d45625a.js",
          revision: "4f54a36d1d45625a",
        },
        {
          url: "/_next/static/chunks/pages/ourbot-3e764f7565ea3c0d.js",
          revision: "3e764f7565ea3c0d",
        },
        {
          url: "/_next/static/chunks/pages/privacy-34512d60e3cbc0f3.js",
          revision: "34512d60e3cbc0f3",
        },
        {
          url: "/_next/static/chunks/pages/product-46f5deac259cf583.js",
          revision: "46f5deac259cf583",
        },
        {
          url: "/_next/static/chunks/pages/staff-32f00eeaa19ff3ff.js",
          revision: "32f00eeaa19ff3ff",
        },
        {
          url: "/_next/static/chunks/pages/tos-ba264515193e685b.js",
          revision: "ba264515193e685b",
        },
        {
          url: "/_next/static/chunks/polyfills-c67a75d1b6f99dc8.js",
          revision: "837c0df77fd5009c9e46d446188ecfd0",
        },
        {
          url: "/_next/static/chunks/webpack-6ef43a8d4a395f49.js",
          revision: "6ef43a8d4a395f49",
        },
        {
          url: "/_next/static/css/25d269c078e94175.css",
          revision: "25d269c078e94175",
        },
        {
          url: "/_next/static/mokM-YpGaQjhIvfLOfXoa/_buildManifest.js",
          revision: "4f1d8ab7dcaf76c48ab11ac1090b155f",
        },
        {
          url: "/_next/static/mokM-YpGaQjhIvfLOfXoa/_ssgManifest.js",
          revision: "b6652df95db52feb4daf4eca35380933",
        },
        {
          url: "/css/customColors.css",
          revision: "630745f9b6cde2a80c3a488c8230948f",
        },
        {
          url: "/css/global.css",
          revision: "685eb77fb1bf41f9be6e8c805878665b",
        },
        {
          url: "/css/nprogress.css",
          revision: "efb97f10ed991c2d38b31bd67afa1afa",
        },
        { url: "/css/tippy.css", revision: "af6d0b2b051a400d17a23dfa766f2a32" },
        {
          url: "/css/tooltip.css",
          revision: "b936df2e8f46776d4611835322fc724c",
        },
        { url: "/img/2.png", revision: "87afc84c6be3f21c854166497b7c53b2" },
        {
          url: "/img/Coffee and cookie.png",
          revision: "1aebd0c696ed9a83620ecd901dd975cd",
        },
        { url: "/img/Faqs.webp", revision: "e19b394081762f0d3f1c3a5959b0e510" },
        {
          url: "/img/Lupacaramain.png",
          revision: "89f20653dd629c7f1aef18ccfd2ac417",
        },
        {
          url: "/img/Privacy Policy.png",
          revision: "1d4c58234e01af678fcb3640f9185596",
        },
        {
          url: "/img/Syahpri Hidayat.png",
          revision: "c6fe26c442783d7ddd1d25e0ddacbf03",
        },
        {
          url: "/img/Terms of Services.png",
          revision: "a397999cf67b98c01339066c0fa63d89",
        },
        {
          url: "/img/The Pier.png",
          revision: "e55aef376a9b7331b3dec3e56cc6cb3b",
        },
        {
          url: "/img/absensi.png",
          revision: "ed6f2652be748597e2aa7791c0dc59b4",
        },
        {
          url: "/img/almera.png",
          revision: "d3731c595870a6f603eb581d050dc4b1",
        },
        {
          url: "/img/amberna.png",
          revision: "ce837a7c7f2534e6020afda6350172d8",
        },
        { url: "/img/andri.jpg", revision: "f3be39d394e964cd6a796f78522c1dd0" },
        { url: "/img/andri.png", revision: "60395745d778bd7f7c66a5b050a0761f" },
        {
          url: "/img/arshtatproject.png",
          revision: "f5d14efb5dc6333543e0245b30728ab2",
        },
        {
          url: "/img/artana.jpg",
          revision: "e29bac35a04842773f1b15ba62b08dc3",
        },
        { url: "/img/awan.jpg", revision: "ba9f12c274d147251141ad9a4a52279e" },
        { url: "/img/awan2.jpg", revision: "544027e11b4ba87dc58a0ff6090144d3" },
        {
          url: "/img/banner2.jpg",
          revision: "1036c8d007e6d5441d85ae1179285f7d",
        },
        { url: "/img/bca.png", revision: "d990ca66942f9b9b397b4dd334fa7131" },
        { url: "/img/bck.png", revision: "2e4c6271d931eee83f48c913b7cfbb51" },
        { url: "/img/bck2.png", revision: "ea97be7cc9373b4ec7b468801f6e60e5" },
        { url: "/img/bck3.png", revision: "d0321896c7e863efbc72903499b5df02" },
        { url: "/img/bck4.png", revision: "6125cc45bd9c34cd87da9731228e5a1d" },
        { url: "/img/blev.png", revision: "862dd61ffdd4c2573d0df4168ba1dfe1" },
        { url: "/img/bot.png", revision: "4771dab1ae5e134300bd3a8fe498604a" },
        { url: "/img/bubb.png", revision: "5ca0a147c8a910129d821b940aa230db" },
        {
          url: "/img/bukanpausorca.png",
          revision: "ae9d7a80e5bb582a50ec720a97901fd7",
        },
        {
          url: "/img/burgir.png",
          revision: "21819f016a5ed137a99a6ab3f80e3440",
        },
        {
          url: "/img/callista.png",
          revision: "465e3132b690bc8ea5bdb41019b382cd",
        },
        { url: "/img/cathy.png", revision: "9cdc0bc2c9e6ce0443b2eff86feb0557" },
        { url: "/img/clara.jpg", revision: "642b37eefb6132202ba1ad5f43e12bc1" },
        {
          url: "/img/cloud-vps.jpg",
          revision: "44569b47bc7dc22bd69c52c27a31867a",
        },
        {
          url: "/img/cloud-vps.webp",
          revision: "a22ab7246c481cbe5eba676b6b8c3516",
        },
        {
          url: "/img/cloudvps.png",
          revision: "73d780c41e2a4cb010b8cbdff350bf0a",
        },
        {
          url: "/img/coffee.png",
          revision: "3aad56adf2330b94c7e779e475101fba",
        },
        {
          url: "/img/cookie.png",
          revision: "ff900b4ad08913727231ead1ba2b709b",
        },
        {
          url: "/img/crafty.png",
          revision: "8541a19ddb1a956fca49e91a5305e606",
        },
        { url: "/img/daisy.png", revision: "ad55a0e113ea3469eae5dabc3252a0d5" },
        { url: "/img/daps.png", revision: "79055988664930007ccc1db08bfcfd83" },
        {
          url: "/img/darabobo.png",
          revision: "c0f5225932947d96b4006ad4f497f20c",
        },
        { url: "/img/del.png", revision: "4d0fb590c22d666ecc8cc750e8ff564b" },
        { url: "/img/dev.png", revision: "6a97cb4fc34060160ac6dd6370c3bae8" },
        {
          url: "/img/discord.png",
          revision: "b08848418b2056599291546f81be50ce",
        },
        {
          url: "/img/discordbot.png",
          revision: "b08848418b2056599291546f81be50ce",
        },
        {
          url: "/img/eclipselogo.png",
          revision: "dcf96eee4140c58a71179ef55a30354a",
        },
        { url: "/img/el.png", revision: "551912c9def48bfa793eae84126dbdaf" },
        { url: "/img/erina.png", revision: "fc4924e0cc7e702ccfccc3ece07a5dc9" },
        {
          url: "/img/gallery.png",
          revision: "ae39e7a064e07de6fc4e9e797dfb90b8",
        },
        {
          url: "/img/gift-left.png",
          revision: "bb95d34fceaf5ea927efb4953b59e3be",
        },
        {
          url: "/img/gift-right.png",
          revision: "84aad877270a4abdf12f21ebd0452227",
        },
        {
          url: "/img/github new.png",
          revision: "a17150d90465d2bb381781ab5baf0147",
        },
        {
          url: "/img/github.png",
          revision: "89c2c0674bdba3d61daf6b1b1e5e82b5",
        },
        {
          url: "/img/github@512px.png",
          revision: "6342be983dd790ef3744b1f1b65ba70d",
        },
        {
          url: "/img/giveawaysbot.jpg",
          revision: "f5f6e4c9c4f94e4ec18fd3b628c4235c",
        },
        { url: "/img/gmail.png", revision: "7f1d37c86aa8f6979747a62ca263c759" },
        {
          url: "/img/graphicdesgin.png",
          revision: "ff90871cee7a5b162b851d72b4369f3e",
        },
        {
          url: "/img/graphicdesign.png",
          revision: "647119e93a83a2411cce9ade626dd124",
        },
        {
          url: "/img/haruka.png",
          revision: "720e1901b6f974be8d5ec44b2d2af06c",
        },
        { url: "/img/help.png", revision: "70fe0ce01d9ade63a63d93e93175fd7e" },
        { url: "/img/help2.png", revision: "d2a1d43979b84c88e2fc6c0bc00d9344" },
        {
          url: "/img/henhen.png",
          revision: "6d7479e234c097a6dd81542ba89a3b8d",
        },
        {
          url: "/img/hosting.png",
          revision: "c0c93c2cc3b93acb995b862aa4d7c977",
        },
        {
          url: "/img/instagram.png",
          revision: "6877fc99e2f36909c43ed69a833e93eb",
        },
        {
          url: "/img/invitetracker.jpg",
          revision: "1004456c459e142c4f7a3b5307419e96",
        },
        { url: "/img/jayzz.png", revision: "cbd54f06203fdfc97658ad74581921fd" },
        { url: "/img/jee.png", revision: "33f00988466657e5ac0e6f6a6ebdb9f3" },
        {
          url: "/img/jvrazor.png",
          revision: "fbb1623f026c6b0fa970486b6de8b372",
        },
        {
          url: "/img/kaijufrenz.png",
          revision: "28723951239d9df6f8e870fe0b280e79",
        },
        {
          url: "/img/kaurama.png",
          revision: "95e506bf68e7f1027d7fc3247f740ccb",
        },
        {
          url: "/img/keranjang.png",
          revision: "04208850be1347950739471522b14d61",
        },
        {
          url: "/img/keranjang2.png",
          revision: "6a7c552eca1a315ae5f2de8a248d5d14",
        },
        {
          url: "/img/keranjang3.png",
          revision: "c76031010eae79e6c01fb6a438f22295",
        },
        { url: "/img/key.png", revision: "06f14dfbaac1606ab663886be2af5b89" },
        { url: "/img/koper.png", revision: "b16238d9b17649f708c78640a332fb98" },
        {
          url: "/img/levelingbot.jpg",
          revision: "28eccd17b3f30be6646038eeb6b696f0",
        },
        {
          url: "/img/lintang.png",
          revision: "f2670933f0fc59c57ddcb33b00b4e52e",
        },
        {
          url: "/img/loading.svg",
          revision: "43a11798fc479eda7f3cc5e402ae1292",
        },
        {
          url: "/img/logo dana.png",
          revision: "1387e7a9867d8df798d4c2cb080b6839",
        },
        {
          url: "/img/logo gopay.png",
          revision: "acb674b70220178c56a56bb02813f311",
        },
        {
          url: "/img/logo ovo.png",
          revision: "24382e2373eff233fba4467b351c90f8",
        },
        { url: "/img/logo.jpg", revision: "3d2f9316fe425f6623cd83ce029eb46c" },
        { url: "/img/logo2.png", revision: "06e199325e79da5a68f21332e639f63f" },
        {
          url: "/img/logomandi.png",
          revision: "09763b4bd71166f3cd8284766e88ef4f",
        },
        { url: "/img/merta.png", revision: "f81c538641bbdfd72e0caf22a680c29f" },
        {
          url: "/img/messagecounter.png",
          revision: "a8d185f5ac0188e865d45ba907ed49e0",
        },
        {
          url: "/img/minigames.png",
          revision: "bd75c2c5deb65c37576cc7015b037801",
        },
        {
          url: "/img/musicstation.png",
          revision: "93a23a6be6311c5b6ddd1eea5b4500a8",
        },
        {
          url: "/img/musicstation1.png",
          revision: "f52bbec0512a2500885abe319330101f",
        },
        {
          url: "/img/musicstation2.png",
          revision: "4cba014acd1991b254f74d97c5fb6f28",
        },
        {
          url: "/img/mystic_bubbletea.png",
          revision: "502bdd45a89593ef900917fc441a0876",
        },
        {
          url: "/img/owocash.jpg",
          revision: "cc13e79f228112da2b2d5095b25bff16",
        },
        {
          url: "/img/partners.gif",
          revision: "8d1d01dfb669e8bff544b2675588257a",
        },
        {
          url: "/img/paypal.png",
          revision: "c38dd7a299645733e5247d54bf206f6f",
        },
        {
          url: "/img/paypalnew.png",
          revision: "3d61e4dcc3b195c4a5c0413831f04d1c",
        },
        {
          url: "/img/per_seus.png",
          revision: "3bf7883c20933fb2fdb416a711c9eadf",
        },
        { url: "/img/pre.svg", revision: "cf8c6935f68fde1543684d4a817f213a" },
        {
          url: "/img/premiumapp.png",
          revision: "09e1037e839aa966e350432f2b71388c",
        },
        {
          url: "/img/product-1.jpg",
          revision: "30e92a1511c85868f6fae032dc1865fe",
        },
        {
          url: "/img/productserverbuilder.jpg",
          revision: "569505c712c1faf6faa8617ea72bdd01",
        },
        { url: "/img/radio.png", revision: "3ead5a3c96fb6f8efebf1b4265976ec2" },
        {
          url: "/img/radio2.png",
          revision: "b2f3e61b9a6ee142cd7212261eca6ddf",
        },
        { url: "/img/raizu.png", revision: "c2cbdaeb4c97f054c70dd6b94a91fe5f" },
        { url: "/img/rere.png", revision: "c9740e6a5b048306245dd01d5a6ce336" },
        {
          url: "/img/server.png",
          revision: "590def8bf6925d1a3b506f041571338f",
        },
        {
          url: "/img/server2.png",
          revision: "b13ba58c19699f21d558768ca84a671f",
        },
        {
          url: "/img/serverbuilder.png",
          revision: "d417146fa155120c8168e5e50809060e",
        },
        {
          url: "/img/shoopepay.png",
          revision: "23e8dd88309263209c947c039a25f45e",
        },
        {
          url: "/img/sourcecode.jpg",
          revision: "3d300904790c9749044530b59ccb370c",
        },
        {
          url: "/img/sourcecode.png",
          revision: "2e6d57abad92fa3e8a27a939f02a3f04",
        },
        {
          url: "/img/sunshine.png",
          revision: "8708a28d7857a034063ded133d23dcc7",
        },
        {
          url: "/img/takberjudul.png",
          revision: "e318ea941d8c807600f985828bdb66cd",
        },
        {
          url: "/img/templatecode.png",
          revision: "f98f7fd6219f609b0fc1bd42ee81a10f",
        },
        {
          url: "/img/tiktok.png",
          revision: "8714386c1ed976548ce633f3627fc837",
        },
        { url: "/img/toki.jpg", revision: "9515089b129244c2712149bf6c659671" },
        {
          url: "/img/twitter.png",
          revision: "39e6bfb0428d9785dd12302fd1acd7fa",
        },
        {
          url: "/img/vanilatex.png",
          revision: "09a408e1330e763746929f5c8e48d0ca",
        },
        {
          url: "/img/vigolouder.png",
          revision: "366507cea53351a04c5dcd924245488a",
        },
        {
          url: "/img/waifumoe.jpeg",
          revision: "e375206b7d600799ec3d2cd5b7a7a073",
        },
        {
          url: "/img/welcomeimage.jpg",
          revision: "194fa48ae45a183abbd817d521ffa275",
        },
        { url: "/img/x new.png", revision: "7eb57922b9ac9c7a5f1d1c490fcac6d8" },
        {
          url: "/img/youtube.png",
          revision: "ec6b254d029920b51aed81471baba783",
        },
        { url: "/img/ᴇɪ8ʜᴛ.png", revision: "f944f44eb0e535cfe5a446ef56f555be" },
        { url: "/js/main.js", revision: "f97c34acf67977a2badf44e89c44fee2" },
      ],
      { ignoreURLParametersMatching: [] },
    ),
    e.cleanupOutdatedCaches(),
    e.registerRoute(
      "/",
      new e.NetworkFirst({
        cacheName: "start-url",
        plugins: [
          {
            cacheWillUpdate: async ({
              request: e,
              response: i,
              event: a,
              state: c,
            }) =>
              i && "opaqueredirect" === i.type
                ? new Response(i.body, {
                    status: 200,
                    statusText: "OK",
                    headers: i.headers,
                  })
                : i,
          },
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /^https:\/\/fonts\.(?:gstatic)\.com\/.*/i,
      new e.CacheFirst({
        cacheName: "google-fonts-webfonts",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 4, maxAgeSeconds: 31536e3 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /^https:\/\/fonts\.(?:googleapis)\.com\/.*/i,
      new e.StaleWhileRevalidate({
        cacheName: "google-fonts-stylesheets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 4, maxAgeSeconds: 604800 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:eot|otf|ttc|ttf|woff|woff2|font.css)$/i,
      new e.StaleWhileRevalidate({
        cacheName: "static-font-assets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 4, maxAgeSeconds: 604800 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:jpg|jpeg|gif|png|svg|ico|webp)$/i,
      new e.StaleWhileRevalidate({
        cacheName: "static-image-assets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 64, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\/_next\/image\?url=.+$/i,
      new e.StaleWhileRevalidate({
        cacheName: "next-image",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 64, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:mp3|wav|ogg)$/i,
      new e.CacheFirst({
        cacheName: "static-audio-assets",
        plugins: [
          new e.RangeRequestsPlugin(),
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:mp4)$/i,
      new e.CacheFirst({
        cacheName: "static-video-assets",
        plugins: [
          new e.RangeRequestsPlugin(),
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:js)$/i,
      new e.StaleWhileRevalidate({
        cacheName: "static-js-assets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:css|less)$/i,
      new e.StaleWhileRevalidate({
        cacheName: "static-style-assets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\/_next\/data\/.+\/.+\.json$/i,
      new e.StaleWhileRevalidate({
        cacheName: "next-data",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      /\.(?:json|xml|csv)$/i,
      new e.NetworkFirst({
        cacheName: "static-data-assets",
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      ({ url: e }) => {
        if (!(self.origin === e.origin)) return !1;
        const i = e.pathname;
        return !i.startsWith("/api/auth/") && !!i.startsWith("/api/");
      },
      new e.NetworkFirst({
        cacheName: "apis",
        networkTimeoutSeconds: 10,
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 16, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      ({ url: e }) => {
        if (!(self.origin === e.origin)) return !1;
        return !e.pathname.startsWith("/api/");
      },
      new e.NetworkFirst({
        cacheName: "others",
        networkTimeoutSeconds: 10,
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
        ],
      }),
      "GET",
    ),
    e.registerRoute(
      ({ url: e }) => !(self.origin === e.origin),
      new e.NetworkFirst({
        cacheName: "cross-origin",
        networkTimeoutSeconds: 10,
        plugins: [
          new e.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 3600 }),
        ],
      }),
      "GET",
    );
});
