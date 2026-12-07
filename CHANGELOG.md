## [1.21.1](https://github.com/xavidop/diamond/compare/v1.21.0...v1.21.1) (2026-12-07)


### Bug Fixes

* **web:** show Australian Baseball League team logos ([#194](https://github.com/xavidop/diamond/issues/194)) ([6408fe3](https://github.com/xavidop/diamond/commit/6408fe332b04048cd391412c3c8a21d2a09bca56))

# [1.21.0](https://github.com/xavidop/diamond/compare/v1.20.0...v1.21.0) (2026-11-05)


### Features

* **mcp:** grow the MCP/DiamondGPT toolset from 18 to 37 tools ([#173](https://github.com/xavidop/diamond/issues/173)) ([3e2fdbc](https://github.com/xavidop/diamond/commit/3e2fdbcfd86082321a2876ea70e9f160eab10522))

# [1.20.0](https://github.com/xavidop/diamond/compare/v1.19.0...v1.20.0) (2026-11-05)


### Features

* **cli:** make the sport/league switch discoverable (sidebar hint, ? help, --sport/--league flags) ([#172](https://github.com/xavidop/diamond/issues/172)) ([7506479](https://github.com/xavidop/diamond/commit/750647954afbb6a41c11ab38dd77f9d2fe042e13))

# [1.19.0](https://github.com/xavidop/diamond/compare/v1.18.4...v1.19.0) (2026-11-05)


### Features

* **leagues:** tell winter sub-leagues apart (LIDOM, LVBP, LMP, LBPRC, AFL, ABL, CS) ([#171](https://github.com/xavidop/diamond/issues/171)) ([7fbaaf9](https://github.com/xavidop/diamond/commit/7fbaaf911d097f6d4b5a896fd0a116973f0915b5))

## [1.18.4](https://github.com/xavidop/diamond/compare/v1.18.3...v1.18.4) (2026-10-22)


### Bug Fixes

* write the cask's quarantine removal as postflight_steps ([#159](https://github.com/xavidop/diamond/issues/159)) ([79e4a8a](https://github.com/xavidop/diamond/commit/79e4a8ad50c35f0d01b049509bc50045cf5ca2a2))

## [1.18.3](https://github.com/xavidop/diamond/compare/v1.18.2...v1.18.3) (2026-10-05)


### Bug Fixes

* post season ([67f8f54](https://github.com/xavidop/diamond/commit/67f8f54463d2a2fd90d671a34b8515e44a305078))

## [1.18.2](https://github.com/xavidop/diamond/compare/v1.18.1...v1.18.2) (2026-08-12)


### Bug Fixes

* deploy ([01d40cb](https://github.com/xavidop/diamond/commit/01d40cb6ea4408a768cbbc1230626ff2f2e5b00a))

## [1.18.1](https://github.com/xavidop/diamond/compare/v1.18.0...v1.18.1) (2026-08-03)


### Bug Fixes

* 8bit smaller ([d176ceb](https://github.com/xavidop/diamond/commit/d176ceb3df65f657a94e30bb54b339fab30fad0f))

# [1.18.0](https://github.com/xavidop/diamond/compare/v1.17.1...v1.18.0) (2026-08-03)


### Bug Fixes

* bump versions ([bf62a48](https://github.com/xavidop/diamond/commit/bf62a48cf9b8001a60341223dc454e41e0b5d4ca))


### Features

* watch it in 8bits ([#80](https://github.com/xavidop/diamond/issues/80)) ([a08f537](https://github.com/xavidop/diamond/commit/a08f537fd770958117d1e97fc3e8636fb469b392))

## [1.17.1](https://github.com/xavidop/diamond/compare/v1.17.0...v1.17.1) (2026-07-23)


### Bug Fixes

* use ts 6 ([e771000](https://github.com/xavidop/diamond/commit/e77100095119eee0099efc92392469cbd6ac8953))

# [1.17.0](https://github.com/xavidop/diamond/compare/v1.16.7...v1.17.0) (2026-07-23)


### Bug Fixes

* correct unfilled pip light-mode visibility and add single-runner tests ([b9eade6](https://github.com/xavidop/diamond/commit/b9eade641e9d7e6214ff1b3a68a5c9f8bbb498a0))
* **miniviewer:** make the fallback panel resizable and viewport-clamped ([89aa32b](https://github.com/xavidop/diamond/commit/89aa32b1f7d882887c7f3e24b8d5b6c0c02475ab))


### Features

* **api:** add daySchedule with probable-pitcher stats for the day slate ([6a794be](https://github.com/xavidop/diamond/commit/6a794be76f2dad2fad0b11c0c8ab501c7b616329))
* **miniviewer:** adapt layout to the window width ([3274f98](https://github.com/xavidop/diamond/commit/3274f98cafeb03766ef452f2c46a935d5adbfca4))
* **miniviewer:** add deriveGameState and reorder the game sort ([cca04b3](https://github.com/xavidop/diamond/commit/cca04b399bc539d0e3cdc2138dcd9083c6f7d7bc))
* **miniviewer:** add focus and slate views ([d5053f5](https://github.com/xavidop/diamond/commit/d5053f5cca4b4a32a685f6a12e3f938e4a59a516))
* **miniviewer:** add keyboard navigation inside the viewer ([e63fb25](https://github.com/xavidop/diamond/commit/e63fb2514ad8f5c088d5ccb2f84d53f30e89fb18))
* **miniviewer:** add score, status and detail bands for focus mode ([46e7a2d](https://github.com/xavidop/diamond/commit/46e7a2d28b6f0270bf0be042c70f3720f24a40fc))
* **miniviewer:** add shared diamond, pips and logo primitives ([9cea5cf](https://github.com/xavidop/diamond/commit/9cea5cf4dbedd09762bf0b7b1c221af9e0584ea6))
* **miniviewer:** add shared game row and linescore grid ([87670ca](https://github.com/xavidop/diamond/commit/87670ca8891256cf1266ac810e3474764e480d0e))
* **miniviewer:** add slate grouping and countdown formatting ([f1ad365](https://github.com/xavidop/diamond/commit/f1ad3658bca4c27fc952dc3afc4a181d92f97112))
* **miniviewer:** extract pitcher and batter stat lines from a boxscore ([4f011fa](https://github.com/xavidop/diamond/commit/4f011fa228bc6be9a58e0c4892175e58a3724a4b))
* **miniviewer:** persist mode and selected game ([4fefb8a](https://github.com/xavidop/diamond/commit/4fefb8a4c2a0344f5b3f9d5c8f17bc02407c795d))
* **miniviewer:** rebuild the scoreboard shell with focus and slate modes ([98ac420](https://github.com/xavidop/diamond/commit/98ac420fe1ad763c43b630b0a6a3975fda1b005e))

## [1.16.7](https://github.com/xavidop/diamond/compare/v1.16.6...v1.16.7) (2026-07-23)


### Bug Fixes

* final timezone issues ([4ca8390](https://github.com/xavidop/diamond/commit/4ca839038222495df7a86cbcc77e210d6c0954d5))

## [1.16.6](https://github.com/xavidop/diamond/compare/v1.16.5...v1.16.6) (2026-07-23)


### Bug Fixes

* final timezone issues ([7e95eaf](https://github.com/xavidop/diamond/commit/7e95eaf33e7639a4f853beca4492149701b23578))

## [1.16.5](https://github.com/xavidop/diamond/compare/v1.16.4...v1.16.5) (2026-07-23)


### Bug Fixes

* timezone issues ([167eec7](https://github.com/xavidop/diamond/commit/167eec77ab2cb617eb9601e474145acf5a758001))

## [1.16.4](https://github.com/xavidop/diamond/compare/v1.16.3...v1.16.4) (2026-07-22)


### Bug Fixes

* schedule timezone ([92a90e7](https://github.com/xavidop/diamond/commit/92a90e746e523c34a6399f42f0c99497f90724ad))

## [1.16.3](https://github.com/xavidop/diamond/compare/v1.16.2...v1.16.3) (2026-07-22)


### Bug Fixes

* timezone ([1908b55](https://github.com/xavidop/diamond/commit/1908b552bcfae055856d9de58ece4a2093c1bcd7))

## [1.16.2](https://github.com/xavidop/diamond/compare/v1.16.1...v1.16.2) (2026-07-22)


### Bug Fixes

* improved standings per league ([8b629f1](https://github.com/xavidop/diamond/commit/8b629f1193685907609bc28837a895243a0f60f5))

## [1.16.1](https://github.com/xavidop/diamond/compare/v1.16.0...v1.16.1) (2026-07-15)


### Bug Fixes

* style and postseason ([6c24055](https://github.com/xavidop/diamond/commit/6c240552a48caaad7a21058c2c354208accc660f))

# [1.16.0](https://github.com/xavidop/diamond/compare/v1.15.0...v1.16.0) (2026-07-14)


### Features

* improve nav ([605fb06](https://github.com/xavidop/diamond/commit/605fb06db7a6df4e81fb1bc42f69333f01211955))
* improve navigation ([3760c6f](https://github.com/xavidop/diamond/commit/3760c6fcca158afacb656b6fdf3014109d474fb5))
* improve page ([57bcfce](https://github.com/xavidop/diamond/commit/57bcfce8172fb210a1fec9db2e685d1488a01bf7))
* new player page ([cd1b5b0](https://github.com/xavidop/diamond/commit/cd1b5b0369f2c2e01f57f906bd8e4532441714b5))

# [1.15.0](https://github.com/xavidop/diamond/compare/v1.14.0...v1.15.0) (2026-07-14)


### Features

* improve order ([2da346d](https://github.com/xavidop/diamond/commit/2da346d44b726f46bfd1827dbd066b61c241c642))

# [1.14.0](https://github.com/xavidop/diamond/compare/v1.13.0...v1.14.0) (2026-07-13)


### Features

* farms ([40b26c8](https://github.com/xavidop/diamond/commit/40b26c84db0a905c5dd28d4d78cb0e4fce71d111))
* more complete platform ([ffa6804](https://github.com/xavidop/diamond/commit/ffa68045e5dfe6b94573a81524c25e92cd22c416))
* statcast + mach highlights ([d18369a](https://github.com/xavidop/diamond/commit/d18369ae931a8b73f5c0cbc340e8526bf4f57498))

# [1.13.0](https://github.com/xavidop/diamond/compare/v1.12.0...v1.13.0) (2026-07-13)


### Features

* news imprvement ([6ff587a](https://github.com/xavidop/diamond/commit/6ff587a7344e5e625c1d1b28c9777190bdf444d0))

# [1.12.0](https://github.com/xavidop/diamond/compare/v1.11.0...v1.12.0) (2026-07-12)


### Features

* added PWA + news reader ([e2c3709](https://github.com/xavidop/diamond/commit/e2c37091b573faf95333ea5c15bfde27721a3147))

# [1.11.0](https://github.com/xavidop/diamond/compare/v1.10.3...v1.11.0) (2026-07-08)


### Features

* bump versions ([4d4f4c3](https://github.com/xavidop/diamond/commit/4d4f4c380fa69c0844f4ad735fcd50e4574a8b09))

## [1.10.3](https://github.com/xavidop/diamond/compare/v1.10.2...v1.10.3) (2026-07-01)


### Bug Fixes

* search page ([f6796d4](https://github.com/xavidop/diamond/commit/f6796d46d79158faa249f9995b2b5f21cd86157f))

## [1.10.2](https://github.com/xavidop/diamond/compare/v1.10.1...v1.10.2) (2026-06-30)


### Bug Fixes

* score on mobile ([588dfef](https://github.com/xavidop/diamond/commit/588dfef6a31beeb9b221dd691ccd27a282ed9cff))

## [1.10.1](https://github.com/xavidop/diamond/compare/v1.10.0...v1.10.1) (2026-06-30)


### Bug Fixes

* **mobile:** disable mini viewer pop-out on mobile + make data tables scroll ([c24c88f](https://github.com/xavidop/diamond/commit/c24c88fc650d503ce1ab937d4b6522d5a99cb227))

# [1.10.0](https://github.com/xavidop/diamond/compare/v1.9.0...v1.10.0) (2026-06-30)


### Features

* **mini:** floating mini viewer — live scoreboard in a PiP window ([1cb1fda](https://github.com/xavidop/diamond/commit/1cb1fda71db9b0be23a308f86344a7c488fe3b28))

# [1.9.0](https://github.com/xavidop/diamond/compare/v1.8.0...v1.9.0) (2026-06-30)


### Features

* per-team transactions and news (CLI + web) ([0d85bb1](https://github.com/xavidop/diamond/commit/0d85bb19c145a67849b8c572bcf48cb27f46be73))

# [1.8.0](https://github.com/xavidop/diamond/compare/v1.7.0...v1.8.0) (2026-06-30)


### Features

* per-team transactions and news (CLI + web) ([bc037aa](https://github.com/xavidop/diamond/commit/bc037aae3efdf956d650a11684fae748e743f497))

# [1.7.0](https://github.com/xavidop/diamond/compare/v1.6.0...v1.7.0) (2026-06-28)


### Bug Fixes

* UI fixes ([f99b4f7](https://github.com/xavidop/diamond/commit/f99b4f73ca2d57354acfec6ce8b6b34eb456a9d9))


### Features

* added face to face ([3afaa6a](https://github.com/xavidop/diamond/commit/3afaa6a2ece3671c4aae8d682e21de0d4e3f6aec))

# [1.6.0](https://github.com/xavidop/diamond/compare/v1.5.2...v1.6.0) (2026-06-27)


### Features

* **cli:** team colors throughout the UI ([37c5e81](https://github.com/xavidop/diamond/commit/37c5e81562452f05d7df617666aefceeeacfed17))

## [1.5.2](https://github.com/xavidop/diamond/compare/v1.5.1...v1.5.2) (2026-06-27)


### Bug Fixes

* web ui imrpvements ([2abf7ae](https://github.com/xavidop/diamond/commit/2abf7ae1c4616513f458b445b495f583e5cd30da))

## [1.5.1](https://github.com/xavidop/diamond/compare/v1.5.0...v1.5.1) (2026-06-27)


### Bug Fixes

* switch to Genkit Agents ([81082d5](https://github.com/xavidop/diamond/commit/81082d54acba80abe5c28b0a7f7922f8b4bcd03b))

# [1.5.0](https://github.com/xavidop/diamond/compare/v1.4.1...v1.5.0) (2026-06-26)


### Features

* **site:** Google Search Console verification + SEO discoverability ([fa835df](https://github.com/xavidop/diamond/commit/fa835df0787c2effdbb1b551b0b5342e3563db1b))

## [1.4.1](https://github.com/xavidop/diamond/compare/v1.4.0...v1.4.1) (2026-06-26)


### Bug Fixes

* added landing GA ([75d305e](https://github.com/xavidop/diamond/commit/75d305e6f211f6a5524c6c78fdfdb7e21428e8c7))

# [1.4.0](https://github.com/xavidop/diamond/compare/v1.3.3...v1.4.0) (2026-06-26)


### Features

* add GA4 analytics + cookie consent to web and site ([2f0f97c](https://github.com/xavidop/diamond/commit/2f0f97cd5686e61fb101315e41178a6a403b829a))

## [1.3.3](https://github.com/xavidop/diamond/compare/v1.3.2...v1.3.3) (2026-06-26)


### Bug Fixes

* added disclaimer ([86b9dc8](https://github.com/xavidop/diamond/commit/86b9dc8ab8a24e31e26d34abf71b7ef366c6788a))

## [1.3.2](https://github.com/xavidop/diamond/compare/v1.3.1...v1.3.2) (2026-06-25)


### Bug Fixes

* **ci:** deploy live via firebase CLI, tolerate no-op release ([deb2dee](https://github.com/xavidop/diamond/commit/deb2dee18ffdd59b9ad1c61f45427418f0b073f0))

## [1.3.1](https://github.com/xavidop/diamond/compare/v1.3.0...v1.3.1) (2026-06-25)


### Bug Fixes

* **ci:** pin firebase-tools to v13 to avoid no-op release error ([9040e46](https://github.com/xavidop/diamond/commit/9040e461501e880098bded2d699fdd3ad6ba9380))

# [1.3.0](https://github.com/xavidop/diamond/compare/v1.2.1...v1.3.0) (2026-06-25)


### Features

* automate firebase hosting deploy ([b2886db](https://github.com/xavidop/diamond/commit/b2886dbe91920e0bdd6aa1be6f7b3eacc5556b86))
* firebase deploment ([cc9d766](https://github.com/xavidop/diamond/commit/cc9d7661501f09b9332acf8904c956197a797efa))

## [1.2.1](https://github.com/xavidop/diamond/compare/v1.2.0...v1.2.1) (2026-06-25)


### Bug Fixes

* change to diamond ([90507f9](https://github.com/xavidop/diamond/commit/90507f9f3f6071ed5350c04ad45b1629f7a56ec0))

# [1.2.0](https://github.com/xavidop/diamond/compare/v1.1.0...v1.2.0) (2026-06-25)


### Bug Fixes

* about ([c101b5c](https://github.com/xavidop/diamond/commit/c101b5c96d42454cff1420f07ad96b84986f58ba))
* **web:** make league picker dropdown readable in light mode ([f23e80b](https://github.com/xavidop/diamond/commit/f23e80b42ed26d59e12469ae1f5aca1e57400854))


### Features

* about page ([a848c53](https://github.com/xavidop/diamond/commit/a848c53e1678aa9df366f50d86d4f7a6ae8704dc))

# [1.1.0](https://github.com/xavidop/diamond/compare/v1.0.3...v1.1.0) (2026-06-25)


### Bug Fixes

* switch to [@xavidop](https://github.com/xavidop) ([5775997](https://github.com/xavidop/diamond/commit/5775997afbdb42f95b5132faf1336978989b07e3))
* **web:** clear pending toast timers on unmount ([c4f5f80](https://github.com/xavidop/diamond/commit/c4f5f80b8373fbca10d28d768aa530536af2a422))
* **web:** notification menu placement + per-game bell on game page ([ddab26c](https://github.com/xavidop/diamond/commit/ddab26c0246383c92a1cbc5a64e6ce8f476516a5))
* **web:** repair light-mode component styles + fill-width sidebar footer ([7f660ff](https://github.com/xavidop/diamond/commit/7f660ffbda45a1c09894b7222030a5e679008502))
* **web:** reset notification baseline on disable; document native-nav tradeoff ([4dc3d98](https://github.com/xavidop/diamond/commit/4dc3d9839334aae7a0a8130d004526d6327b774a))
* **web:** restyle notification controls to match design system ([8c076e6](https://github.com/xavidop/diamond/commit/8c076e620db6d91693b65508d17cf6664e801008))
* **web:** stack sidebar footer so the notifications bell fits inside it ([651c7be](https://github.com/xavidop/diamond/commit/651c7be5011dac57427f2362509278afe3304a84))


### Features

* add updates to the CLI ([824deab](https://github.com/xavidop/diamond/commit/824deabf571ae8d31b26419e551dbb0ce2091aa4))
* **web:** add notification diff core + vitest ([c83030f](https://github.com/xavidop/diamond/commit/c83030f9bc1f768da31c14bcdffe2c9a51ca124a))
* **web:** add notification message builder + native firing ([9147aea](https://github.com/xavidop/diamond/commit/9147aea7f1c23965a171474679c364f17e6c6e8b))
* **web:** add notification polling hook ([f5efdd1](https://github.com/xavidop/diamond/commit/f5efdd1679fc6d479122583d57161fc334ddd00f))
* **web:** add notifications bell, feed dropdown, and settings ([e7564a4](https://github.com/xavidop/diamond/commit/e7564a4756a12bdd62705975de94bb6fe4c396f5))
* **web:** add notifications context ([41ecd80](https://github.com/xavidop/diamond/commit/41ecd80e053b403a2b6b1d579aba856c4fcc5c01))
* **web:** add per-game notify bell to scoreboard cards ([6e1aaeb](https://github.com/xavidop/diamond/commit/6e1aaeb017191f02b49c38a5bc01dc233bc06a3e))
* **web:** add per-game notify bell to Today cards; add Playwright for UI verification ([3fc18a0](https://github.com/xavidop/diamond/commit/3fc18a06ceab9e5222f9264a9788470821544105))
* **web:** add toast context + viewport ([582661b](https://github.com/xavidop/diamond/commit/582661ba69ffa1a1775b563ba2886fcf7e373051))
* **web:** wire notification providers, poller, and toast viewport ([6778b9e](https://github.com/xavidop/diamond/commit/6778b9e7babc351239a8f3eb214c412246f66f10))

## [1.0.3](https://github.com/xavidop/diamond/compare/v1.0.2...v1.0.3) (2026-06-24)


### Bug Fixes

* build ([4a11351](https://github.com/xavidop/diamond/commit/4a11351847d6503a73550650cc3c129537392ebf))

## [1.0.2](https://github.com/xavidop/diamond/compare/v1.0.1...v1.0.2) (2026-06-24)


### Bug Fixes

* deploy ([d246a7e](https://github.com/xavidop/diamond/commit/d246a7ea6dbd96581c905426b3c91fc960ceec44))

## [1.0.1](https://github.com/xavidop/diamond/compare/v1.0.0...v1.0.1) (2026-06-24)


### Bug Fixes

* deployment ([e990e10](https://github.com/xavidop/diamond/commit/e990e104c9b2a1f0e1becfd75941d369b07fcd10))

# 1.0.0 (2026-06-23)


### Bug Fixes

* **ci:** use classic docker pipe so the CLI image build finds the binary ([f25144d](https://github.com/xavidop/diamond/commit/f25144d99922e03d9eaae2aafc9541b6d291cee5))
* imrpove images ([f5a3390](https://github.com/xavidop/diamond/commit/f5a339075b05b36c3237c8b416837fef6f66d855))
* path ([81d7611](https://github.com/xavidop/diamond/commit/81d76119b7eed9a2f5687c1391a9d4f1542740c5))
* release ([b511eec](https://github.com/xavidop/diamond/commit/b511eecb8fa3fd70022f2d817fef2f034dadad38))

# 1.0.0 (2026-06-23)


### Bug Fixes

* **ci:** use classic docker pipe so the CLI image build finds the binary ([f25144d](https://github.com/xavidop/diamond/commit/f25144d99922e03d9eaae2aafc9541b6d291cee5))
* path ([81d7611](https://github.com/xavidop/diamond/commit/81d76119b7eed9a2f5687c1391a9d4f1542740c5))

## [1.0.1](https://github.com/xavidop/diamond/compare/v1.0.0...v1.0.1) (2026-06-23)


### Bug Fixes

* **ci:** trigger GoReleaser on release tags ([f5ec29e](https://github.com/xavidop/diamond/commit/f5ec29e5fe85c8193f89629846eebc02d49697f8))
* deplyoment ([1441dc1](https://github.com/xavidop/diamond/commit/1441dc16be6d1f620a76748ff87c1657c47b96df))

# 1.0.0 (2026-06-23)


### Bug Fixes

* add TypeScript interfaces to PlayerPage (MlbPerson, MlbStatGroup, MlbStatSplit) ([a8e1939](https://github.com/xavidop/diamond/commit/a8e193935f33b32533b7a854706b41a6fb40ae63))
* add TypeScript interfaces to TeamPage (MlbTeam, MlbRosterPlayer) ([18016ce](https://github.com/xavidop/diamond/commit/18016ce4ab83221abfbc59f6fa738d2932f993ce))
* clean up painted depth field + use /model slash command in DiamondGPT ([e515bfd](https://github.com/xavidop/diamond/commit/e515bfdd5c589afcefa495b5cac36835f2475417))
* **cli:** correct player search endpoint to /people/search?names= ([62a7ca6](https://github.com/xavidop/diamond/commit/62a7ca662f0bf75f6c8a281805be6b2c84dceeb4))
* **cli:** drop duplicate rolling sparkline on player Overview ([8e9087f](https://github.com/xavidop/diamond/commit/8e9087fb2a7dd917fc9bbb78c0d19768274b119e))
* **cli:** game view - clear errors, private tick types, truncate alignment, correct run totals ([fa829ed](https://github.com/xavidop/diamond/commit/fa829ed1c8b7dbfcb26f59427b4bc2f7698341ad))
* **cli:** live badge text and ET timezone suffix in scores view ([e944f4b](https://github.com/xavidop/diamond/commit/e944f4be3e1784e49a4d5239ed9059b387bcd74a))
* **cli:** make Home credit a left-aligned clickable link ([ada0125](https://github.com/xavidop/diamond/commit/ada012509edec866f1d45589b3ed2b68d930b53d))
* **cli:** notifications wiring, help overlay, q-key, standings L10, cobra flags, go version ([da357f5](https://github.com/xavidop/diamond/commit/da357f54cb94457283b35a77bfb9736821cbf92e))
* **cli:** remove dead notifyOn field, trigger player search on prefill ([9c56f8a](https://github.com/xavidop/diamond/commit/9c56f8ab490e5595f0a3dfe31c8622e1661507e7))
* **cli:** wider scores panel, ET times, two-column game header ([c3f8894](https://github.com/xavidop/diamond/commit/c3f88943f3dd5bd0c8aa7a3593f8991d5f5bcfdf))
* comprehensive light mode content flip + dark mode depth ([0357e79](https://github.com/xavidop/diamond/commit/0357e792769e980d7f45b63914aa8c6c802c7691)), closes [#6b7a00](https://github.com/xavidop/diamond/issues/6b7a00) [#0c0c16](https://github.com/xavidop/diamond/issues/0c0c16) [#17172a](https://github.com/xavidop/diamond/issues/17172a)
* dark mode navy bg, light mode root container, stronger card borders ([16eabe9](https://github.com/xavidop/diamond/commit/16eabe9dbd29cf6d192589ed94b405e610d50d61)), closes [#0c0c16](https://github.com/xavidop/diamond/issues/0c0c16) [#17172a](https://github.com/xavidop/diamond/issues/17172a) [#f0ede6](https://github.com/xavidop/diamond/issues/f0ede6)
* deploy ([bc0cab9](https://github.com/xavidop/diamond/commit/bc0cab9bb34244778721780fb3b2e1df921f0d8d))
* depth-chart pitcher labels, spaced Last-10 form, Vs re-pick + role filter ([3d991d1](https://github.com/xavidop/diamond/commit/3d991d1e014111488e28a30ea105fbb6f3a1bc69))
* improve type safety and cn() consistency in TodayPage + ScoreboardPage ([d34e490](https://github.com/xavidop/diamond/commit/d34e49096fdab09a2eeb8319e9ccd16673f21b03))
* markdown ([d067791](https://github.com/xavidop/diamond/commit/d0677911c58ba3a17b6072d0bb7cace4ed3bf405))
* move run-diff number next to the team name for readability ([1baf827](https://github.com/xavidop/diamond/commit/1baf827cc0afe21d4c1db9ea426444dc053b524e))
* refresh Home games + sidebar live scores on a 30s background tick ([8a35d9e](https://github.com/xavidop/diamond/commit/8a35d9e62b01d1ad62c389783be2accdaed715c8))
* remove unused sportId variable in AppLayout root component ([ab76852](https://github.com/xavidop/diamond/commit/ab76852f68a051e170a374b92051d9f7758b887a))
* replace border-black/8 with arbitrary value (not on Tailwind opacity scale) ([473a390](https://github.com/xavidop/diamond/commit/473a39011c07fd5ad061783269a11cb7f2673d5c))
* replace text-white/38 with arbitrary value in nav-item [@apply](https://github.com/apply) ([9b4aa5f](https://github.com/xavidop/diamond/commit/9b4aa5fa8748fa15612747967a3e20af4f2d6e6d))
* scope light mode content overrides to main only (chrome was going transparent) ([a3c8b31](https://github.com/xavidop/diamond/commit/a3c8b31c6f60ee1bf5e19815581bf8fdaf530de3))
* **site:** preserve image aspect ratio + add MCP section ([34393e5](https://github.com/xavidop/diamond/commit/34393e54c2ea731875f41116993b978a2d1d2fa9))
* sport picker opens upward, dark mode readability, light mode sidebar chrome ([c0a816e](https://github.com/xavidop/diamond/commit/c0a816e691b043c4f6f8d81c19af9246cb2e5e6f))
* surface still-live games that span midnight (sidebar + today's scores) ([39d0fef](https://github.com/xavidop/diamond/commit/39d0fefce4ea5a9e3443c4b24aa3d55475970bbd))
* Task 9 — correct volt-500 contrast (text-black not text-white) + chart colors ([63699f0](https://github.com/xavidop/diamond/commit/63699f0d3ce55df1f8a73be55bb96ef1db01b803)), closes [#9494b0](https://github.com/xavidop/diamond/issues/9494b0) [#080810](https://github.com/xavidop/diamond/issues/080810)
* **ui:** awards view follows the winner cursor so all winners stay visible ([1d028fc](https://github.com/xavidop/diamond/commit/1d028fc01148b3a119e8a7b317723ec8fdde3a13))
* **ui:** bounded-stagger run-diff cascade; drop redundant min helper ([0793098](https://github.com/xavidop/diamond/commit/0793098f27ce381df2b7340372427b47503461b3))
* **ui:** deterministic shared series-game ordering for postseason drill parity ([eb571b0](https://github.com/xavidop/diamond/commit/eb571b0b8067a735a94879b730e6e25a665086ce))
* **ui:** escapable vs-player opponent search; guard nil player; trim dead reveal cap ([3749aa0](https://github.com/xavidop/diamond/commit/3749aa01e63f277e010ff3fb37ce93d7865ae125))
* **ui:** game Esc joins the back-stack; harden history cap; guard tests ([c026750](https://github.com/xavidop/diamond/commit/c0267508f938a8d72abed548d460c74fd29e5700))
* **ui:** glossary reveal replays on entry; page scroll; window/scroll bounds ([585e8e3](https://github.com/xavidop/diamond/commit/585e8e317c306f695c64ae390b9c937ecdb450a3))
* **ui:** rename shadowing url var; gofmt team/api ([9efd4a5](https://github.com/xavidop/diamond/commit/9efd4a5f05f57acf56d32cdf6aeaf6809f40ea1e))
* **ui:** reset draft cursor on load, guard empty picks, drop dead scroll field ([51337b2](https://github.com/xavidop/diamond/commit/51337b29b09c313953b0f03cf3081dbb7267a906))
* **ui:** shared switchTab triggers recent-plays load from any tab; guard nil player; spray empty state ([9f85c58](https://github.com/xavidop/diamond/commit/9f85c58002a8155229f5ad43809d99d2a32a6251))
* **ui:** tab-agnostic team help bar; drop dead depth-chart pitcher branch ([99b006a](https://github.com/xavidop/diamond/commit/99b006a973747d17b42728311e5993312190ed2c))
* **ui:** trim trailing newline in renderPlayerBody (team drill-down spacing) ([1ff391c](https://github.com/xavidop/diamond/commit/1ff391cb388f01cb41f87bc42d386db3b63e540d))
* **ui:** year-by-year career guard + bounded-stagger bars ([e3f115b](https://github.com/xavidop/diamond/commit/e3f115b2b72e40ed2f1f8cb9fccc2462bf4d9b45))
* **web/server:** trim env-var key in resolveKey; assert error body in missing-message test ([4e4a068](https://github.com/xavidop/diamond/commit/4e4a068d5d5e09e6f59d55fa8920a536fabfc9a7))


### Features

* add pitch/volt/danger palette + Barlow Condensed + DM Mono fonts ([43d30de](https://github.com/xavidop/diamond/commit/43d30dec0b561b5b1260a1deae497fd141a540b0))
* background per-game score notifications + surface yesterday's live in scores ([35be9ad](https://github.com/xavidop/diamond/commit/35be9ada6c02c0776a3616e823710dccc0da9c6e))
* bunch of new features ([63d4382](https://github.com/xavidop/diamond/commit/63d4382726d60da4389b97e25c2d76db9a477c5f))
* **cli:** add ASCII spray chart for hit locations ([d50743e](https://github.com/xavidop/diamond/commit/d50743e1204371507cd3802918619043f6bf10d6))
* **cli:** add charts to the player view ([b488157](https://github.com/xavidop/diamond/commit/b48815717ebb16f3602986f5a492b8f501e7472c))
* **cli:** add cobra subcommands for all views ([55aa955](https://github.com/xavidop/diamond/commit/55aa95559797d335fb6dfb19b1740f56c75b035e))
* **cli:** add desktop notifications for score changes ([15e9f5d](https://github.com/xavidop/diamond/commit/15e9f5d2b6550a6e1601b291d5619457daebb6a7))
* **cli:** add in-memory TTL cache ([4edab17](https://github.com/xavidop/diamond/commit/4edab178b212f09302b4f5afeb3bef06cd118daf))
* **cli:** add league picker overlay ([5bd674f](https://github.com/xavidop/diamond/commit/5bd674f334a90bbec26beba7cb59e8e7ee08f890))
* **cli:** add MLB API client and endpoint functions ([7930778](https://github.com/xavidop/diamond/commit/7930778fc3a6ee0b9bb670473f52fbfe5c2a72e2))
* **cli:** add MLB API type definitions ([26b62d4](https://github.com/xavidop/diamond/commit/26b62d49b9e6e2e4cad1b2820eeed83b0288483b))
* **cli:** add pitch zone heatmap ([ffefbc5](https://github.com/xavidop/diamond/commit/ffefbc58f117d436ed7470e35faa49e017913de2))
* **cli:** add styles, navigation messages, and app root model ([607f795](https://github.com/xavidop/diamond/commit/607f795ea4858b11cf90c3dbf3bc80cfe39e9594))
* **cli:** add win probability sparkline chart ([78dac4b](https://github.com/xavidop/diamond/commit/78dac4b7d621dc892d2e49c97e50237789b6ff5a))
* **cli:** complete Diamond CLI — all views, visualizations, notifications ([497e849](https://github.com/xavidop/diamond/commit/497e8493a819f8b1375c5ee485d7866182428f45))
* **cli:** credit + website link on Home and in --help ([edc000c](https://github.com/xavidop/diamond/commit/edc000c812b1a155dafbfd5cb34a5c4541185586))
* **cli:** gradient headers via go-colorful, linescore table, count display ([3ccc445](https://github.com/xavidop/diamond/commit/3ccc44513e244f440b5c704461ec9d0eba3f3fff))
* **cli:** implement game view with tabs and auto-refresh ([0368291](https://github.com/xavidop/diamond/commit/03682916666fd6a26ef2a2dbae4099941583a3b0))
* **cli:** implement leaders view with stat category switcher ([46abd8c](https://github.com/xavidop/diamond/commit/46abd8c0209e6cc7818b2587d0c13853c8d55d0a))
* **cli:** implement main menu TUI model ([7ae9e9a](https://github.com/xavidop/diamond/commit/7ae9e9a8fb6daa52892e15b8d2b8ecd8729bf5e3))
* **cli:** implement player view with search and stats ([5223a75](https://github.com/xavidop/diamond/commit/5223a756cfdb8a85b54cdd7a5723bd2204fe5cdc))
* **cli:** implement scores view with auto-refresh ([4eb7b65](https://github.com/xavidop/diamond/commit/4eb7b65d887491318b975d857ed8c307b57e8ac2))
* **cli:** implement standings view with division tabs ([29de447](https://github.com/xavidop/diamond/commit/29de447eca83ec62390513b5aec376fcbd17d9ad))
* **cli:** implement team view with search and roster tab ([687634f](https://github.com/xavidop/diamond/commit/687634f921080a3647e725247437aecbc5af92f5))
* **cli:** label the rolling-form chart axis + peak/low ([ebf647f](https://github.com/xavidop/diamond/commit/ebf647f8ae840baee57c712cddc6f6d95686cf6e))
* **cli:** redesign — adaptive colors, left-border selection, panel borders, golazo-style ([4aa85b0](https://github.com/xavidop/diamond/commit/4aa85b0d723365a38dd996ace9996c4804af078c))
* **cli:** scaffold Go module and cobra root command ([4d419ee](https://github.com/xavidop/diamond/commit/4d419ee80dc37304db2d4475e9fae52f125e51b7))
* **cli:** show build version in the UI ([1ef3647](https://github.com/xavidop/diamond/commit/1ef364729aafdc24e3fe323bc300df7e304335f9))
* **cli:** split pitch Zone into Zone (dots) + Heat (heatmap) tabs ([61df606](https://github.com/xavidop/diamond/commit/61df606b20369ead794c62f9124f111a7f623160))
* **cli:** visual overhaul — golazo-style panel headers, split scores, cursor highlight, dark bg ([774aefd](https://github.com/xavidop/diamond/commit/774aefdbbe5e48827af91978f48f72110e3621b0))
* collapse standings from 9 tabs to 3 with an all-divisions view ([135b457](https://github.com/xavidop/diamond/commit/135b4577d41f4e11cfda5188fa727790753fc7dd))
* **mlb:** concurrent PlayerRecentPlays (bounded pool, partial-failure tolerant) ([04d6234](https://github.com/xavidop/diamond/commit/04d62349addc4b23cef242950d1de8b25369d2a4))
* **mlb:** play matchup/spin/code fields + arsenal/role-filter aggregation ([245c39c](https://github.com/xavidop/diamond/commit/245c39c5b71264e6bb6f64b303c8e4f61a20304a))
* paint the depth-chart field + VS redesign + standings/postseason/sidebar/gpt polish ([59c8635](https://github.com/xavidop/diamond/commit/59c86350770251ba4cc1d26783ab9e89c7d796dc))
* redesign depth chart as a clean position-grouped table ([5449376](https://github.com/xavidop/diamond/commit/54493765604f832dd8cd607eff76ef4ce3add335))
* redesign TodayPage with editorial game cards, stat boxes, and headshots ([37b87cd](https://github.com/xavidop/diamond/commit/37b87cd277e82756e03ad5df3b53be570d8086a6))
* rename diamond→pitch, accent→volt across all src files; remove old palette ([d64458b](https://github.com/xavidop/diamond/commit/d64458ba2df613f4870dd9a87a4e9228e8027853))
* rewrite AppLayout with 200px sidebar, mobile drawer, and bottom tab bar ([6272d3d](https://github.com/xavidop/diamond/commit/6272d3dfd9b639f9a6ca67dd5c288410e142330f))
* rewrite index.css with pitch/volt editorial design tokens ([0f68594](https://github.com/xavidop/diamond/commit/0f68594e266baecbeeb40be00386fce66b8947a8))
* **site:** add "Developed by @xavidop" credit in footer ([d3f22e6](https://github.com/xavidop/diamond/commit/d3f22e63675e89f5a75f17921bfd9368b94f64f1))
* **site:** Astro landing page + GitHub Pages deploy ([8f42313](https://github.com/xavidop/diamond/commit/8f42313c05d94dde879989688ea1edee55288cd5))
* **site:** document the CLI live-notification feature ([fbfa568](https://github.com/xavidop/diamond/commit/fbfa568bba4a09d373a18a73ddac20665507c798))
* Task 10 — TeamPage editorial hero with prominent logo + display typography ([7326b4f](https://github.com/xavidop/diamond/commit/7326b4f19e3e6d891882386c0f8e4d195921e632))
* Task 11 — SearchPage + FavoritesPage headshots and logos ([68ac95b](https://github.com/xavidop/diamond/commit/68ac95b06e715a8998d703f39e765607a24e18a7))
* Task 8 — PlayerPage editorial hero with headshot + jersey badge ([92a8d32](https://github.com/xavidop/diamond/commit/92a8d329a304b7118401eb011907b60ddeb14bac))
* **ui:** back-tab navigation in team detail view ([7095104](https://github.com/xavidop/diamond/commit/70951043b166f3f88cdf597720842d82a4fab109))
* **ui:** drill from awards winners into player detail ([13d9b92](https://github.com/xavidop/diamond/commit/13d9b92bff1a87cfe26be3facf9fdebe8b11c902))
* **ui:** drill from draft picks into player detail ([036a87b](https://github.com/xavidop/diamond/commit/036a87b224636954ea30ae1eeff6fe5cc63b09c6))
* **ui:** drill from history HR/ERA leaders into player detail ([17d70e8](https://github.com/xavidop/diamond/commit/17d70e8c617bee071ffec38e93c1866d19d7a841))
* **ui:** drill from leaders & streaks into player detail ([bcea0ca](https://github.com/xavidop/diamond/commit/bcea0cad88fddec2570d0ae64832d924411dabeb))
* **ui:** drill from postseason games into game detail ([441ed12](https://github.com/xavidop/diamond/commit/441ed12366deed7127254a3f375603d8901fb3de))
* **ui:** navigation back-stack (drill push / Esc pop / sidebar clear) ([071bee3](https://github.com/xavidop/diamond/commit/071bee32974ec290fc89e0c265bce4d18100f15e))
* **ui:** open player detail directly by id (drill target) ([cae1921](https://github.com/xavidop/diamond/commit/cae19214c543de182eb53f6cc0d21c957779acf1))
* **ui:** player spray/zone/arsenal tabs with recent-games window toggle ([ef19da4](https://github.com/xavidop/diamond/commit/ef19da488657f0cbccfbebd778f58f2a4a3b5ead))
* **ui:** player vs-player matchup tab with opponent search ([774b7bd](https://github.com/xavidop/diamond/commit/774b7bd7a6203ee43221cd84166c9564a86763f7))
* **ui:** player year-by-year/career tab with animated bars ([a1e4054](https://github.com/xavidop/diamond/commit/a1e405447ea351cbb4b04a7b67acf0b7ffe9953e))
* **ui:** role-adaptive tabs in the player view (Overview/Splits/Years/Vs) ([f84ba2f](https://github.com/xavidop/diamond/commit/f84ba2fddaf38f8e4a20249678be5e81c2fce576))
* **ui:** searchable glossary view ([fc535de](https://github.com/xavidop/diamond/commit/fc535de38d70c7044eda7e90ce5d7d5c6c67a738))
* **ui:** standings run-differential view with diverging bars ([481bbff](https://github.com/xavidop/diamond/commit/481bbff0c364e5f5713ada69da6b5248c12129e2))
* **ui:** team depth-chart tab (field diagram) ([ec433e5](https://github.com/xavidop/diamond/commit/ec433e5bb872b0884cfe203ba23a9b17a99a9d14))
* **ui:** team game-log tab (W/L heat strip) ([05e0c46](https://github.com/xavidop/diamond/commit/05e0c464510890a9e5f9a9a8e38f8cc362a17ef4))
* update Primitives SectionTitle to editorial scale with eyebrow ([a9246ca](https://github.com/xavidop/diamond/commit/a9246caa7f1820221b8d496a02f162bf37523c6d))
* update ScoreboardPage with volt live badge and editorial score typography ([202794e](https://github.com/xavidop/diamond/commit/202794ed04174c580e864d71f07c902f4b8a936a))
* **web/server:** 18 Genkit MLB tools matching the CLI ([4e967b0](https://github.com/xavidop/diamond/commit/4e967b09bf17cc00767d8af41f2dcfa4de642843))
* **web/server:** DiamondGPT engine (providers, key resolution, ask) ([e37ef8f](https://github.com/xavidop/diamond/commit/e37ef8f46a05b99f757e186001beefbed468bd27))
* **web/server:** Express API (/api/providers, /api/chat) + static serving ([ffaabeb](https://github.com/xavidop/diamond/commit/ffaabeb46b0dace9a687e949128ec143306493d8))
* **web/server:** fetch-based MLB Stats API client ([a21a253](https://github.com/xavidop/diamond/commit/a21a2537c4951680495f13e354ea309831cc1a33))
* **web:** DiamondGPT chat page, route, and nav entry ([5893f00](https://github.com/xavidop/diamond/commit/5893f00cdba53fedfb859e98d963ef2659df3a27))
* **web:** DiamondGPT frontend API client ([c9cda51](https://github.com/xavidop/diamond/commit/c9cda5179e073e471b5107416e55018d3f5a76fa))
