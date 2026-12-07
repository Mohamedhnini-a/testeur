const fs = require('fs/promises');

// الليستة ديال الروابط ديالك
const sourceUrls = [
    "https://github.com/whoahaow/rjsxrd/raw/refs/heads/main/githubmirror/bypass/bypass-all.txt",
    "https://github.com/0xRadikal/Free-v2ray-Configs/raw/refs/heads/main/all/configs.txt",
    "https://github.com/TelegaVPN/free-vpn-keys/raw/refs/heads/main/sub/v2raytun/all.txt",
    "https://github.com/lanzm/MetaFetch/raw/refs/heads/master/list.txt",
    "https://github.com/10Dream/sub-mod/raw/refs/heads/main/sub/split/ws.txt",
    "https://github.com/mehrab-shafae/V2rayCollects/raw/refs/heads/master/sub/sub_merge.txt",
    
    "https://github.com/Mohamedhnini-a/testeur/raw/refs/heads/main/working_configs.txt",
    "https://github.com/Z-ikko/ZikkO-Vpn-configs/raw/refs/heads/main/sub/all.txt",
    "https://github.com/morpheusadam/v2ray-config/raw/refs/heads/main/subs/bundles/vmess.txt",
    "https://github.com/morpheusadam/v2ray-config/raw/refs/heads/main/subs/bundles/vless.txt",
    "https://github.com/morpheusadam/v2ray-config/raw/refs/heads/main/subs/bundles/trojan.txt",
    "https://github.com/liMilCo/v2r/raw/refs/heads/main/new_configs.txt",
    "https://github.com/Delta-Kronecker/V2ray-Config/raw/refs/heads/main/config/all_configs.txt",
    "https://github.com/0xRadikal/Free-v2ray-Configs/raw/refs/heads/main/all/configs.txt",
    "https://github.com/MaxFreudDrethe/VCC/raw/refs/heads/main/configs/tls.txt",
    "https://github.com/MaxFreudDrethe/VCC/raw/refs/heads/main/configs/all.txt",
    "https://github.com/MohammadBahemmat/V2ray-Collector/raw/refs/heads/main/servers/trojan_servers.txt",
    "https://github.com/MohammadBahemmat/V2ray-Collector/raw/refs/heads/main/servers/vless_servers.txt",
    "https://github.com/MohammadBahemmat/V2ray-Collector/raw/refs/heads/main/servers/vmess_servers.txt",
    "https://raw.githubusercontent.com/0xRadikal/Free-v2ray-Configs/refs/heads/main/all/configs.txt",
    "https://raw.githubusercontent.com/Firmfox/Proxify/refs/heads/main/v2ray_configs/separated_by_protocol/mixed.txt",
    "https://raw.githubusercontent.com/MustafaBaqer/VestraNet-Nodes/refs/heads/main/subscriptions/mix-normal.txt",
    "https://raw.githubusercontent.com/miladtahanian/V2RayCFGDumper/refs/heads/main/sub.txt",
    "https://github.com/barry-far/V2ray-Config/raw/refs/heads/main/All_Configs_Sub.txt",
     "https://github.com/Mohamedhnini-a/testeur/raw/refs/heads/main/working_configs.txt",
    "https://github.com/Mohamedhnini-a/testeur/raw/refs/heads/main/working_configs.txt",
    "https://translate.yandex.ru/translate?url=https://bitbucket.org/igareck/vpn-configs-for-russia/raw/main/Export/v2rayN_PC/BLACK_VLESS_RUS_mobile_v2rayN.txt&lang=de-de",
"https://raw.githubusercontent.com/drmikecrypto/PulseConfigs/HEAD/secure/configs.txt",
"https://raw.githubusercontent.com/sakha1370/OpenRay/main/output_iran/iran_top100.txt",
"https://vpnkeys.me/api/v1/keys",
"https://raw.githubusercontent.com/10ium/ScrapeAndCategorize/refs/heads/main/output_configs/France.txt",
"https://raw.githubusercontent.com/hamedcode/port-based-v2ray-configs/main/sub/vmess.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/tcp.txt",
"https://raw.githubusercontent.com/ninjastrikers/Nexus-nodes/main/configs/vmess.txt",
"https://raw.githubusercontent.com/alirzza9/ConfigsHUB-VLESS/HEAD/sub/vless-de.txt",
"https://raw.githubusercontent.com/alirzza9/ConfigsHUB-VLESS/HEAD/sub/vless-de-plain.txt",
"https://bitbucket.org/igareck/vpn-configs-for-russia/raw/main/Export/v2rayN_PC/WHITE-CIDR-RU-all-v2rayN.txt",
"https://raw.githubusercontent.com/barry-far/V2ray-config/main/Splitted-By-Protocol/trojan.txt",
"https://raw.githubusercontent.com/hamedcode/port-based-v2ray-configs/main/detailed/vmess/80.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/FR.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/IM.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/IM.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/batches/v2ray/batch_005.txt",
"https://raw.githubusercontent.com/drmikecrypto/PulseConfigs/HEAD/secure/configs_base64.txt",
"https://molido-sub.hidooch980.workers.dev/sub/1",
"https://raw.githubusercontent.com/SoliSpirit/SolVPN/main/Protocols/vless.txt",
"https://raw.githubusercontent.com/Hidashimora/free-vpn-anti-rkn/main/configs/29.txt",
"https://raw.githubusercontent.com/Idolvpn/Automate-V2ray-Config-Collector/main/configs/lite_mix_sub.txt",
"https://raw.githubusercontent.com/Idolvpn/Automate-V2ray-Config-Collector/main/configs/mix_sub.txt",
"https://raw.githubusercontent.com/Idolvpn/Automate-V2ray-Config-Collector/main/configs/mix.txt",
"https://raw.githubusercontent.com/hidooch980/molidovpn-android/main/remote/shard-nodes.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/cy/mixed",
"https://gitlab.com/igareck/vpn-configs-for-russia/-/raw/main/WHITE-CIDR-RU-all.txt",
"https://gitea.com/igareck/vpn-configs-for-russia/raw/branch/main/Export/Base64/PROXIES_ONLY/WHITE-CIDR-RU-all-base64.txt",
"https://raw.githubusercontent.com/barry-far/V2ray-Config/main/Base64/Sub4_base64.txt",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/refs/heads/main/WHITE-CIDR-RU-all.txt",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/main/Export/v2rayN_PC/WHITE-CIDR-RU-all-v2rayN.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/IR.txt",
"https://raw.githubusercontent.com/pog7x/vpn-configs/refs/heads/master/githubmirror/1.txt",
"https://raw.githubusercontent.com/liketolivefree/kobabi/main/sub_all.txt",
"https://raw.githubusercontent.com/pie-with-jam/PulseProxy/main/source/config/storage.json",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/countries/ch.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-V2Hub3-merged",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/countries/ee.txt",
"https://raw.githubusercontent.com/Danialsamadi/v2go/refs/heads/main/AllConfigsSub.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/nl/mixed",
"https://raw.githubusercontent.com/mohammadaz2/v2rayConfigsForYou/main/sub/vless.txt",
"https://raw.githack.com/igareck/vpn-configs-for-russia/main/BLACK_VLESS_RUS_mobile.txt",
"https://raw.githubusercontent.com/aviamastersgh/vpn-free-russia/main/ru_configs.txt",
"https://raw.githubusercontent.com/shabane/kamaji/master/hub/self/tested/trojan.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/countries/jp.txt",
"https://raw.githubusercontent.com/ShatakVPN/ConfigForge-V2Ray/main/configs/kz/all.txt",
"https://raw.githubusercontent.com/Hidashimora/free-vpn-anti-rkn/main/configs/28.1.txt",
"https://raw.githubusercontent.com/rtwo2/FastNodes/main/sub/countries/GB.txt",
"https://raw.githubusercontent.com/Mokafela/Config-Finder/master/split/sub-NL.txt",
"https://raw.githubusercontent.com/asgharkapk/Sub-Config-Extractor/refs/heads/main/output_configs/mixed/10ium/base64-encoder/10ium_trojan_iran.txt.yaml",
"https://raw.githubusercontent.com/whoahaow/rjsxrd/main/githubmirror/bypass/bypass-3.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/robin.nscl.ir.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-telegram-configs-collector-shadowsocks",
"https://raw.githubusercontent.com/free18/v2ray/refs/heads/main/v.txt",
"https://raw.githubusercontent.com/yaney01/Yaney01/main/temporary",
"https://raw.githubusercontent.com/lorenzazy7kenyon/free-vpn-subscriptions/main/output/by-country/v2ray-base64-GB.txt",
"https://raw.githubusercontent.com/Hidashimora/free-vpn-anti-rkn/main/configs/18.1.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/batches/v2ray/batch_004.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/countries/tr.txt",
"https://raw.githubusercontent.com/ShatakVPN/ConfigForge-V2Ray/main/configs/de/all.txt",
"https://raw.githubusercontent.com/10ium/ScrapeAndCategorize/refs/heads/main/output_configs/Samoa.txt",
"https://raw.githubusercontent.com/Freedom-Guard-Builder/Freedom-Finder/HEAD/out/configs/all.txt",
"https://raw.githubusercontent.com/Farid-Karimi/Config-Collector/refs/heads/main/mixed_iran.txt",
"https://raw.githubusercontent.com/Leon406/SubCrawler/refs/heads/main/sub/share/a11",
"https://raw.githubusercontent.com/sakha1370/OpenRay/main/output/country/GB.txt",
"https://raw.githubusercontent.com/amirkma/proxykma/refs/heads/main/mix.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/JP.txt",
"https://raw.githubusercontent.com/sakha1370/OpenRay/main/output/country/DE.txt",
"https://raw.githubusercontent.com/EEvanescence/4Diana/main/By-protocol/ss.txt",
"https://raw.githubusercontent.com/Au1rxx/free-vpn-subscriptions/main/output/all-verified/v2ray-base64-0005.txt",
"https://raw.githubusercontent.com/Mai-kun/vless-sub-hub/main/docs/sub/vpn_netherlands.txt",
"https://raw.githubusercontent.com/Mai-kun/vless-sub-hub/main/docs/sub/vpn_netherlands_raw.txt",
"https://raw.githubusercontent.com/coldwater-10/V2ray-Config/main/Sub7.txt",
"https://raw.githubusercontent.com/Hidashimora/free-vpn-anti-rkn/main/configs/13.1.txt",
"https://raw.githubusercontent.com/F0rc3Run/F0rc3Run/refs/heads/main/Best-Results/proxies.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-telegram-configs-collector-grpc",
"https://raw.githubusercontent.com/barry-far/V2ray-Config/main/Sub14.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/channels/networks/ws",
"https://raw.githubusercontent.com/grisha-seleznev/free-vless-keys-russia/main/keys.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/shadowmere.xyz",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/countries/ir.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/networks/ws",
"https://raw.githubusercontent.com/asgharkapk/Sub-Config-Extractor/refs/heads/main/output_configs/mixed/ermaozi.yaml",
"https://raw.githubusercontent.com/F0rc3Run/F0rc3Run/refs/heads/main/Best-Results/sub.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/splitted/subscribe",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/subscribe/layers/ipv4",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/refs/heads/main/Export/v2rayN_PC/WHITE-CIDR-RU-all-v2rayN.txt",
"https://raw.githubusercontent.com/Argh94/V2RayAutoConfig/refs/heads/main/configs/ShadowSocks.txt",
"https://raw.githubusercontent.com/mvladbrox-hub/vpn-super-v2rayng/main/subscription.txt",
"https://raw.githubusercontent.com/Mokafela/Co-Killer/master/split/sub-DE.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/batches/v2ray/batch_008.txt",
"https://raw.githubusercontent.com/Mokafela/Config-Finder/master/split/sub-DE.txt",
"https://raw.githubusercontent.com/drmikecrypto/PulseConfigs/HEAD/protocols/trojan_base64.txt",
"https://raw.githubusercontent.com/hamedcode/port-based-v2ray-configs/main/detailed/trojan/80.txt",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/main/Export/Base64/PROXIES_ONLY/WHITE-CIDR-RU-all-base64.txt",
"https://vless.svinakraft.workers.dev/podpiska.txt",
"https://raw.githubusercontent.com/wuqb2i4f/xray-config-toolkit/main/output/base64/mix-uri",
"https://raw.githubusercontent.com/Mai-kun/vless-sub-hub/main/docs/sub/other_other.txt",
"https://raw.githubusercontent.com/Mai-kun/vless-sub-hub/main/docs/sub/other_other_raw.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/CZ.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/IT.txt",
"https://raw.githubusercontent.com/heliataromi/ConfigHub/subscription/vless_base64.txt",
"https://raw.githubusercontent.com/PlanAslii/vira-v2ray-configs/main/countries/DE.txt",
"https://dfantomasd.github.io/MyVPN-subscription/public/happ.txt",
"https://dfantomasd.github.io/MyVPN-subscription/public/karing.txt",
"https://raw.githubusercontent.com/dfantomasd/MyVPN-subscription/main/public/happ.txt",
"https://raw.githubusercontent.com/dfantomasd/MyVPN-subscription/main/public/karing.txt",
"https://raw.githubusercontent.com/LeilaoMi/AutoMergePublicNodes-Optimized/data/output/all.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/BG.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/BG.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/IT.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-HiN-VPN-trojan",
"https://raw.githubusercontent.com/asgharkapk/Sub-Config-Extractor/refs/heads/main/output_configs/mixed/10ium/HiN-VPN/subscription/base64/trojan.yaml",
"https://raw.githubusercontent.com/F0rc3Run/F0rc3Run/refs/heads/main/splitted-by-protocol/shadowsocks.txt",
"https://raw.githubusercontent.com/shabane/kamaji/master/hub/self/tested/best.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-VpnClashFaCollector-mixed.txt",
"https://raw.githubusercontent.com/MohammadBahemmat/V2ray-Collector/main/all_servers.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-VpnClashFaCollector-v2ray_free_config_iran.txt",
"https://raw.githubusercontent.com/MahanKenway/Freedom-V2Ray/HEAD/configs/vmess.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/F0rc3Run_shadowsocks",
"https://raw.githubusercontent.com/Mehinator/Derafsh/main/derafsh_sources.json",
"https://limilco.github.io/v2r/sub/4.txt#V2R-4",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-telegram-configs-collector-non-tls",
"https://raw.githack.com/sakazxc1400-creator/free-vpn-sub/data/output/sub.txt",
"https://raw.githack.com/igareck/vpn-configs-for-russia/main/Export/Base64/PROXIES_ONLY/BLACK_VLESS_RUS_mobile_base64.txt",
"https://vless.svinakraft.workers.dev/Top500.txt",
"https://translate.yandex.ru/translate?url=https://bitbucket.org/igareck/vpn-configs-for-russia/raw/main/Export/Base64/PROXIES_ONLY/BLACK_VLESS_RUS_mobile_base64.txt&lang=de-de",
"https://gitlab.com/igareck/vpn-configs-for-russia/-/raw/main/BLACK_VLESS_RUS_mobile.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/F0rc3Run_shadowsocks",
"https://raw.githubusercontent.com/asgharkapk/Sub-Config-Extractor/refs/heads/main/output_configs/mixed/10ium/HiN-VPN/subscription/hiddify/mix.yaml",
"https://raw.githubusercontent.com/Maskkost93/kizyak-vpn-4.0/refs/heads/main/kizyakbeta7.txt",
"https://raw.githubusercontent.com/longlon/v2ray-config/HEAD/Sub23.txt",
"https://raw.githubusercontent.com/MahanKenway/Pusheen-V2Ray/main/subscriptions/reachable-vless.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/SK.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/SK.txt",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/refs/heads/main/Export/Base64/PROXIES_ONLY/Vless-Reality-White-Lists-Rus-Mobile-base64.txt",
"https://raw.githubusercontent.com/asgharkapk/Sub-Config-Extractor/refs/heads/main/output_configs/mixed/darkvpn.yaml",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/countries/fr.txt",
"https://raw.githubusercontent.com/10ium/ScrapeAndCategorize/refs/heads/main/output_configs/UAE.txt",
"https://gitea.com/igareck/vpn-configs-for-russia/raw/branch/main/Vless-Reality-White-Lists-Rus-Mobile.txt",
"https://raw.githubusercontent.com/Danialsamadi/v2go/main/Splitted-By-Protocol/cloudflare.txt",
"https://raw.githubusercontent.com/10ium/ScrapeAndCategorize/refs/heads/main/output_configs/Seychelles.txt",
"https://raw.githubusercontent.com/Danialsamadi/v2go/main/Splitted-By-Protocol/ss.txt",
"https://raw.githubusercontent.com/ShatakVPN/ConfigForge-V2Ray/main/configs/hu/all.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10Dream-VpnClashFaCollector-gemini_passed.txt",
"https://raw.githubusercontent.com/10ium/ScrapeAndCategorize/refs/heads/main/output_configs/Italy.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/reality.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/ba/mixed",
"https://raw.githack.com/Maskkost93/kizyak-vpn-4.0/refs/heads/main/kizyakbeta8.txt",
"https://raw.githubusercontent.com/yy1588133/proxy-pool/main/v2ray.txt",
"https://raw.githubusercontent.com/ShatakVPN/ConfigForge-V2Ray/main/configs/pt/all.txt",
"https://raw.githubusercontent.com/Argh94/V2RayAutoConfig/refs/heads/main/configs/Indonesia.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/batches/v2ray/batch_006.txt",
"https://raw.githubusercontent.com/ramram33/Ram-v2ray-configs/HEAD/reality_strict_configs_base64.txt",
"https://raw.githubusercontent.com/sakha1370/OpenRay/main/output/country/FR.txt",
"https://raw.githubusercontent.com/coldwater-10/V2ray-Config/main/Sub5.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/RO.txt",
"https://raw.githubusercontent.com/MatinGhanbari/v2ray-configs/main/subscriptions/filtered/subs/trojan.txt",
"https://raw.githubusercontent.com/Au1rxx/free-vpn-subscriptions/main/output/stable/v2ray-base64-0003.txt",
"https://raw.githubusercontent.com/roosterkid/openproxylist/main/V2RAY_BASE64.txt",
"https://raw.githubusercontent.com/Argh94/V2RayAutoConfig/refs/heads/main/configs/Canada.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/grpc.txt",
"https://raw.githubusercontent.com/Argh94/V2RayAutoConfig/refs/heads/main/configs/Sweden.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/10ium-V2Hub3-shadowsocks",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/031.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/countries/jp.txt",
"https://raw.githubusercontent.com/Hidashimora/free-vpn-anti-rkn/main/configs/30.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/HU.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/HU.txt",
"https://raw.githubusercontent.com/Mokafela/Config-Finder/master/split/sub-FR.txt",
"https://raw.githubusercontent.com/lorenzazy7kenyon/free-vpn-subscriptions/main/output/by-country/v2ray-base64-SG.txt",
"https://raw.githubusercontent.com/asgharkapk/Sub-Config-Extractor/refs/heads/main/output_configs/mixed/10ium/HiN-VPN/subscription/source/base64/conectvpn10.yaml",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/se/mixed",
"https://raw.githubusercontent.com/hamedcode/port-based-v2ray-configs/main/detailed/trojan/2053.txt",
"https://raw.githubusercontent.com/hamedcode/port-based-v2ray-configs/main/sub/port_8080.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-V2Hub3-shadowsocks",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/batches/v2ray/batch_007.txt",
"https://raw.githubusercontent.com/TelegaVPN/free-vpn-keys/main/sub/base64/for-russia.txt",
"https://codeberg.org/telegavpn/free-vpn-keys/raw/branch/main/sub/base64/for-russia.txt",
"https://raw.githubusercontent.com/pie-with-jam/PulseProxy/main/githubmirror/22.txt",
"https://raw.githubusercontent.com/10ium/V2Hub3/refs/heads/main/Split/Normal/shadowsocks",
"https://raw.githubusercontent.com/ARSHANONY/V2sub/HEAD/sub_vip.txt",
"https://raw.githubusercontent.com/liMilCo/v2r/main/pro/ss.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/BE.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/BE.txt",
"https://raw.githubusercontent.com/10ium/ScrapeAndCategorize/refs/heads/main/output_configs/Russia.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/countries/fi.txt",
"https://raw.githubusercontent.com/longlon/v2ray-config/HEAD/Sub9.txt",
"https://raw.githubusercontent.com/rango-cfs/NewCollector/refs/heads/main/v2ray_links.txt",
"https://raw.githubusercontent.com/10ium/ScrapeAndCategorize/refs/heads/main/output_configs/Netherlands.txt",
"https://raw.githubusercontent.com/free-nodes/v2rayfree/main/sub",
"https://raw.githubusercontent.com/liMilCo/v2r/main/sub/4.txt#V2R-4",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/awesome-vpn-awesome-vpn-all",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/main/Export/Base64/PROXIES_ONLY/BLACK_VLESS_RUS_base64.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/peasoft-NoMoreWalls-list_raw.txt",
"https://raw.githubusercontent.com/BlackKillrt/config_for_V2Ray/HEAD/ConfigMan",
"https://raw.githubusercontent.com/nyeinkokoaung404/V2ray-Configs/main/Splitted-By-Protocol/trojan.txt",
"https://raw.githubusercontent.com/Danialsamadi/v2go/main/Splitted-By-Protocol/vless.txt",
"https://raw.githubusercontent.com/pie-with-jam/PulseProxy/main/githubmirror/29.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/RO.txt",
"https://raw.githubusercontent.com/whoahaow/rjsxrd/main/githubmirror/bypass/bypass-1.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/EE.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/EE.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/batches/v2ray/batch_001.txt",
"https://raw.githubusercontent.com/ProblemTheCode/SylphNet-public/main/sub/sub.txt",
"https://raw.githubusercontent.com/pie-with-jam/5ubscrpt10n-Reborn/main/protocols/tr.txt",
"https://raw.githubusercontent.com/hamedcode/port-based-v2ray-configs/main/detailed/trojan/2087.txt",
"https://raw.githubusercontent.com/drmikecrypto/PulseConfigs/HEAD/all/configs_base64.txt",
"https://gitlab.com/igareck/vpn-configs-for-russia/-/raw/main/BLACK_VLESS_RUS.txt",
"https://raw.githubusercontent.com/longlon/v2ray-config/HEAD/Sub12.txt",
"https://raw.githubusercontent.com/3000S-HTTP/sNSub/main/output/best59_base64.txt",
"https://raw.githubusercontent.com/3000S-HTTP/sNSub/main/output/best59.txt",
"https://raw.githubusercontent.com/3000S-HTTP/sNSub/HEAD/output/best59.txt",
"https://raw.githubusercontent.com/3000S-HTTP/sNSub/HEAD/output/best59_base64.txt",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/refs/heads/main/BLACK_VLESS_RUS.txt",
"https://raw.githubusercontent.com/10ium/ScrapeAndCategorize/refs/heads/main/output_configs/Trojan.txt",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/refs/heads/main/Export/v2rayN_PC/BLACK_VLESS_RUS_v2rayN.txt",
"https://raw.githubusercontent.com/barry-far/V2ray-Config/main/Splitted-By-Protocol/trojan.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-VpnClashFaCollector-ping_passed.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/peasoft-NoMoreWalls-list_raw.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/countries/fr.txt",
"https://bitbucket.org/igareck/vpn-configs-for-russia/raw/main/Export/Base64/PROXIES_ONLY/BLACK_VLESS_RUS_base64.txt",
"https://raw.githubusercontent.com/heliataromi/ConfigHub/subscription/trojan.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/countries/de.txt",
"https://raw.githubusercontent.com/asgharkapk/Sub-Config-Extractor/refs/heads/main/output_configs/mixed/10ium/V2Hub3/merged_base64.yaml",
"https://raw.githubusercontent.com/sakha1370/OpenRay/main/output/site_access/aistudio.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/grpc.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/reality.txt",
"https://gh-proxy.com/raw.githubusercontent.com/Ruk1ng001/freeSub/main/v2ray",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/10ium-telegram-configs-collector-shadowsocks",
"https://codeberg.org/igareck/vpn-configs-for-russia/raw/branch/main/BLACK_VLESS_RUS_mobile.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/protocols/trojan.txt",
"https://raw.githubusercontent.com/lorenzazy7kenyon/free-vpn-subscriptions/main/output/by-country/v2ray-base64-NL.txt",
"https://raw.githubusercontent.com/kort0881/vpn-vless-configs-russia/main/data/githubmirror/ru-sni-local/vless.txt",
"https://raw.githubusercontent.com/svinakraft-maker/FlareFeed/main/public/trojan.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/sub.whitedns.shop",
"https://raw.githubusercontent.com/mrdevmohamed/v2ray-configs/main/Sub2.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-V2Hub3-trojan",
"https://raw.githubusercontent.com/whoahaow/rjsxrd/main/githubmirror/bypass/bypass-all.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/luxxuria-harvester-ping_tested.txt",
"https://raw.githubusercontent.com/Firmfox/proxify/main/v2ray_configs/separated_by_protocol/trojan.txt",
"https://raw.githubusercontent.com/kasesm/Free-Config/refs/heads/main/all_raw.txt",
"https://raw.githubusercontent.com/MahanKenway/Pusheen-V2Ray/main/subscriptions/all.base64",
"https://raw.githubusercontent.com/Firmfox/proxify/main/v2ray_configs/separated_by_protocol/vless.txt",
"https://codeberg.org/igareck/vpn-configs-for-russia/raw/branch/main/Export/v2rayN_PC/BLACK_VLESS_RUS_mobile_v2rayN.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/IR.txt",
"https://raw.githubusercontent.com/EEvanescence/4Diana/main/By-protocol/vless.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/batches/v2ray/batch_002.txt",
"https://codeberg.org/igareck/vpn-configs-for-russia/raw/branch/main/Export/Base64/PROXIES_ONLY/BLACK_VLESS_RUS_mobile_base64.txt",
"https://raw.githubusercontent.com/shabane/kamaji/master/hub/CR.txt",
"https://raw.githubusercontent.com/hamedcode/port-based-v2ray-configs/main/sub/top100.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-V2Hub3-reality",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/countries/pl.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/FI.txt",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/refs/heads/main/Export/v2rayN_PC/BLACK_VLESS_RUS_mobile_v2rayN.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/country/us.txt",
"https://clashxw.github.io/uploads/2026/11/1-20261101.txt",
"https://raw.githubusercontent.com/pie-with-jam/PulseProxy/main/githubmirror/12.txt",
"https://raw.githubusercontent.com/heliataromi/ConfigHub/subscription/mixed_lite.txt",
"https://raw.githubusercontent.com/ProblemTheCode/SylphNet-public/main/sub/sub_plain.txt",
"https://raw.githubusercontent.com/FLAT447/v2ray-lists/main/BLACK_LTE.txt",
"https://raw.githubusercontent.com/roosterkid/openproxylist/refs/heads/main/V2RAY_RAW.txt",
"https://raw.githubusercontent.com/TelegaVPN/free-vpn-keys/main/sub/v2raytun/all.txt",
"https://raw.githubusercontent.com/miladtahanian/V2RayCFGDumper/refs/heads/main/sub.txt",
"https://raw.githubusercontent.com/LeilaoMi/AutoMergePublicNodes-Optimized/main/output/verified.txt",
"https://raw.githubusercontent.com/shabane/kamaji/master/hub/self/tested/b64/trojan.txt",
"https://raw.githubusercontent.com/Shayanthn/V2ray-Tester-Pro/main/working_configs.json",
"https://raw.githubusercontent.com/0xRadikal/Free-v2ray-Configs/main/protocols/trojan.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/countries/ie.txt",
"https://raw.githubusercontent.com/Ruk1ng001/freeSub/main/v2ray",
"https://raw.githubusercontent.com/3000S-HTTP/sNSub/main/output/trojan_base64.txt",
"https://raw.githubusercontent.com/FLAT447/v2ray-lists/main/BASE64/BLACK_LTE.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/ee/mixed",
"https://raw.githubusercontent.com/SoliSpirit/SolVPN/main/Subscribes/sub1.txt",
"https://raw.githubusercontent.com/asgharkapk/Sub-Config-Extractor/refs/heads/main/output_configs/mixed/10ium/HiN-VPN/subscription/source/base64/configfa.yaml",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/SI.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/SI.txt",
"https://raw.githubusercontent.com/jafarm83/ConfigV2Ray/main/jafar.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/awesome-vpn-awesome-vpn-all",
"https://raw.githubusercontent.com/pie-with-jam/PulseProxy/main/githubmirror/5.txt",
"https://raw.githubusercontent.com/PlanAslii/vira-v2ray-configs/main/countries/NL.txt",
"https://raw.githubusercontent.com/mahdibland/V2RayAggregator/master/Eternity",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/014.txt",
"https://vpnkeys.me/llms-full.txt",
"https://freevpnkeys.com/api/v1/keys",
"https://raw.githubusercontent.com/HamoonSoleimani/Pr0xySh4rk/refs/heads/main/Pr0xySh4rk_SubBase64.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/004.txt",
"https://raw.githubusercontent.com/TelegaVPN/free-vpn-keys/main/sub/base64/all.txt",
"https://raw.githubusercontent.com/hamedcode/port-based-v2ray-configs/main/sub/port_2086.txt",
"https://raw.githubusercontent.com/Freedom-Guard-Builder/Freedom-Finder/HEAD/out/configs/mixed.txt",
"https://raw.githack.com/igareck/vpn-configs-for-russia/main/Export/Base64/PROXIES_ONLY/BLACK_VLESS_RUS_base64.txt",
"https://bitbucket.org/igareck/vpn-configs-for-russia/raw/main/Export/v2rayN_PC/BLACK_VLESS_RUS_v2rayN.txt",
"https://raw.githubusercontent.com/StarLordKarma/v2rayn-auto-subscription/main/working_base64.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/PL.txt",
"https://codeberg.org/igareck/vpn-configs-for-russia/raw/branch/main/BLACK_VLESS_RUS.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/datacenters/akamai.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/datacenters/akamai.txt",
"https://raw.githubusercontent.com/Realmec21/Xer0x-vless-hub/main/subscriptions/fast.txt",
"https://shadowmere.xyz/api/b64sub/",
"https://raw.githubusercontent.com/SoliSpirit/SolVPN/main/Countrys/Germany.txt",
"https://raw.githubusercontent.com/mehrdadmb2/V2ray_Sub/main/Mix.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/gb/mixed",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/v2FreeHub-v2hub-configs-Sub-AutoUpdate",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/SE.txt",
"https://shadowmere.xyz/api/b64sub",
"https://raw.githubusercontent.com/kasesm/Free-Config/main/vless_raw.txt",
"https://gitea.com/igareck/vpn-configs-for-russia/raw/branch/main/Export/v2rayN_PC/BLACK_VLESS_RUS_v2rayN.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/datacenters/gcore.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/datacenters/gcore.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/DE.txt",
"https://raw.githubusercontent.com/Hidashimora/free-vpn-anti-rkn/main/configs/32.1.txt",
"https://raw.githubusercontent.com/SoliSpirit/SolVPN/main/Protocols/trojan.txt",
"https://raw.githubusercontent.com/awesome-vpn/awesome-vpn/master/all",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/countries/se.txt",
"https://raw.githubusercontent.com/TheCrowCreature/v2rayExtractor/refs/heads/main/mix/sub.html",
"https://raw.githubusercontent.com/zhangdunlong/free-v2ray-nodes/main/unique_nodes.txt",
"https://raw.githubusercontent.com/zhangdunlong/free-v2ray-nodes/main/nodes_base64.txt",
"https://raw.githubusercontent.com/0xRadikal/Free-v2ray-Configs/main/Countries/Canada.txt",
"https://raw.githubusercontent.com/pie-with-jam/5ubscrpt10n-Reborn/main/mini/m1n1-5ub-26.txt",
"https://raw.githubusercontent.com/DrFarhad2/v2ray_configs_pools/HEAD/v2ray_configs_pools%20vip.txt",
"https://raw.githubusercontent.com/Argh94/V2RayAutoConfig/refs/heads/main/configs/USA.txt",
"https://raw.githubusercontent.com/barry-far/V2ray-config/main/Sub4.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-V2rayCollectorLite-mixed_iran.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/10ium-V2rayCollectorLite-vless_iran.txt",
"https://raw.githubusercontent.com/alirzza9/ConfigsHUB-VLESS/HEAD/sub/vless-all.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/networks/grpc",
"https://raw.githubusercontent.com/grisha-seleznev/free-vless-keys-russia/main/sub.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/SE.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/SG.txt",
"https://raw.githubusercontent.com/Idolvpn/Automate-V2ray-Config-Collector/main/configs/vless.txt",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/main/BLACK_VLESS_RUS_mobile.txt",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/refs/heads/main/Export/Base64/PROXIES_ONLY/BLACK_VLESS_RUS_mobile_base64.txt",
"https://raw.githubusercontent.com/lorenzazy7kenyon/free-vpn-subscriptions/main/output/by-country/v2ray-base64-FR.txt",
"https://raw.githubusercontent.com/mehrtat/vless-collector/main/sub.txt",
"https://raw.githubusercontent.com/alirzza9/ConfigsHUB-VLESS/HEAD/sub/vless-all-plain.txt",
"https://raw.githubusercontent.com/ermaozi/get_subscribe/main/subscribe/v2ray.txt",
"https://bitbucket.org/igareck/vpn-configs-for-russia/raw/main/Export/v2rayN_PC/BLACK_VLESS_RUS_mobile_v2rayN.txt",
"https://raw.githubusercontent.com/zieng2/wl/main/vless_universal.txt",
"https://raw.githubusercontent.com/FLAT447/v2ray-lists/main/BASE64/BLACK_FULL.txt",
"https://raw.githubusercontent.com/Hidashimora/free-vpn-anti-rkn/main/configs/4.1.txt",
"https://raw.githubusercontent.com/AzadNetCH/Clash/main/AzadNet.txt",
"https://raw.githubusercontent.com/MahanKenway/Freedom-V2Ray/main/configs/ss_sub.txt",
"https://translate.yandex.ru/translate?url=https://bitbucket.org/igareck/vpn-configs-for-russia/raw/main/BLACK_VLESS_RUS_mobile.txt&lang=de-de",
"https://raw.githubusercontent.com/PlanAslii/vira-v2ray-configs/main/countries/US.txt",
"https://raw.githubusercontent.com/asgharkapk/Sub-Config-Extractor/refs/heads/main/output_configs/mixed/Surfboardv2ray/TGParse/splitted/trojan.yaml",
"https://raw.githubusercontent.com/liMilCo/v2r/main/best.txt",
"https://tuftytech.github.io/ShellShift/sub_all.txt",
"https://raw.githubusercontent.com/lorenzazy7kenyon/free-vpn-subscriptions/main/output/by-country/v2ray-base64-JP.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/zieng2-wl-vless_universal.txt",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/refs/heads/main/BLACK_VLESS_RUS_mobile.txt",
"https://raw.githubusercontent.com/lanzm/MetaFetch/master/list.b64",
"https://raw.githubusercontent.com/igareck/vpn-configs-for-russia/main/Export/Base64/PROXIES_ONLY/BLACK_VLESS_RUS_mobile_base64.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/10ium-telegram-configs-collector-non-tls",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/LV.txt",
"https://raw.githubusercontent.com/0xRadikal/Free-v2ray-Configs/main/top100.txt",
"https://raw.githubusercontent.com/hamedcode/port-based-v2ray-configs/main/detailed/vmess/443.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/Delta-Kronecker_trojan",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/AU.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/zieng2-wl-vless_universal.txt",
"https://raw.githubusercontent.com/drmikecrypto/PulseConfigs/main/candidates.json",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/021.txt",
"https://translate.yandex.ru/translate?url=https://bitbucket.org/igareck/vpn-configs-for-russia/raw/main/BLACK_VLESS_RUS.txt&lang=de-de",
"https://gitea.com/igareck/vpn-configs-for-russia/raw/branch/main/Export/Base64/PROXIES_ONLY/BLACK_VLESS_RUS_mobile_base64.txt",
"https://raw.githubusercontent.com/sakha1370/OpenRay/main/output_iran/irancell_top100.txt",
"https://raw.githack.com/igareck/vpn-configs-for-russia/main/Export/v2rayN_PC/BLACK_VLESS_RUS_mobile_v2rayN.txt",
"https://raw.githubusercontent.com/10ium/ScrapeAndCategorize/refs/heads/main/output_configs/Finland.txt",
"https://raw.githubusercontent.com/MahanKenway/Pusheen-V2Ray/main/subscriptions/all-vless.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/countries/es.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/10ium-VpnClashFaCollector-trojan.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/country/uk.txt",
"https://raw.githubusercontent.com/rtwo2/FastNodes/main/sub/countries/MX.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/ro/mixed",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_013.txt",
"https://raw.githubusercontent.com/kort0881/vpn-vless-configs-russia/main/data/githubmirror/clean/trojan.txt",
"https://raw.githubusercontent.com/morpheusadam/v2ray-config/main/subs/bundles/tls.txt",
"https://raw.githubusercontent.com/kort0881/vpn-vless-configs-russia/main/output/vless.txt",
"https://raw.githubusercontent.com/morpheusadam/v2ray-config/main/subs/bundles/lite.txt",
"https://raw.githubusercontent.com/morpheusadam/v2ray-config/main/subs/bundles/best.txt",
"https://raw.githubusercontent.com/morpheusadam/v2ray-config/main/subs/bundles/all.txt",
"https://raw.githubusercontent.com/morpheusadam/v2ray-config/main/subs/bundles/trojan.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/protocols/trojan.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_014.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/009.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_015.txt",
"https://raw.githubusercontent.com/Abobirec/bezdelnicha-vpn0chek/HEAD/BLACK_VLESS_RUS_mobile.txt",
"https://raw.githubusercontent.com/rtwo2/FastNodes/main/sub/countries/MH.txt",
"https://raw.githubusercontent.com/MahanKenway/Freedom-V2Ray/main/configs/trojan.txt",
"https://raw.githubusercontent.com/pie-with-jam/5ubscrpt10n-Reborn/main/mini/m1n1-5ub-14.txt",
"https://raw.githubusercontent.com/kort0881/vpn-vless-configs-russia/main/data/githubmirror/clean/vless.txt",
"https://raw.githubusercontent.com/MahanKenway/Freedom-V2Ray/main/configs/trojan_sub.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_004.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_004.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_011.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_011.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_007.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_008.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_006.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_008.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_006.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_003.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_005.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_005.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_012.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/010.txt",
"https://raw.githubusercontent.com/MahanKenway/Freedom-V2Ray/HEAD/configs/trojan.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_002.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_001.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/013.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/lu/mixed",
"https://raw.githubusercontent.com/TheCrowCreature/v2rayExtractor/refs/heads/main/trojan.html",
"https://raw.githubusercontent.com/morpheusadam/v2ray-config/main/subs/bundles/mini.txt",
"https://alireza786786.github.io/Free-V2ray-Configs/servers/trojan_servers.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_009.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_013.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/reality.txt",
"https://raw.githubusercontent.com/rtwo2/FastNodes/main/sub/countries/IM.txt",
"https://raw.githubusercontent.com/hamedcode/port-based-v2ray-configs/main/sub/trojan.txt",
"https://raw.githubusercontent.com/morpheusadam/v2ray-config/main/subs/bundles/medium.txt",
"https://raw.githubusercontent.com/kort0881/vpn-vless-configs-russia/main/data/githubmirror/ru-sni/vless.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_016.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/kz/mixed",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/non-tls.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/datacenters/cloudflare.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/xhttp.txt",
"https://raw.githubusercontent.com/thealiiakbarii-ai/VCC/main/configs/all.txt",
"https://raw.githubusercontent.com/thealiiakbarii-ai/VCC/main/configs/vless.txt",
"https://raw.githubusercontent.com/hamedcode/port-based-v2ray-configs/main/detailed/trojan/443.txt",
"https://raw.githubusercontent.com/penhandev/AutoAiVPN/HEAD/allConfigs.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/non-tls.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/US.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_010.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/xhttp.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/030.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/tls.txt",
"https://gh-proxy.com/https://raw.githubusercontent.com/zueston/proxy-hub/main/out/base64.txt",
"https://ghproxy.net/https://raw.githubusercontent.com/zueston/proxy-hub/main/out/base64.txt",
"https://gcore.jsdelivr.net/gh/zueston/proxy-hub@main/out/base64.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-telegram-configs-collector-tls",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/tls.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/10ium-telegram-configs-collector-tls",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/020.txt",
"https://raw.githubusercontent.com/aydinverse/my-sub/HEAD/sub.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/datacenters/cloudflare.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/ipv4.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-telegram-configs-collector-ws",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/ipv4.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/ws.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/ws.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/US.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/10ium-telegram-configs-collector-ws",
"https://raw.githubusercontent.com/Leon406/SubCrawler/master/sub/share/vless",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-telegram-configs-collector-trojan",
"https://raw.githubusercontent.com/MohammadBahemmat/V2ray-Collector/main/servers/trojan_servers.txt",
"https://raw.githubusercontent.com/Danialsamadi/v2go/main/Splitted-By-Protocol/trojan.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-telegram-configs-collector-vless",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/10ium-telegram-configs-collector-vless",
"https://raw.githubusercontent.com/LeilaoMi/AutoMergePublicNodes-Optimized/main/output/global.txt",
"https://raw.githubusercontent.com/R3ZARAHIMI/tg-v2ray-configs-every2h/main/conf-week.txt",
"https://raw.githubusercontent.com/EEvanescence/4Diana/main/By-protocol/cloudflare.txt",
"https://raw.githubusercontent.com/kort0881/vpn-vless-configs-russia/main/data/githubmirror/clean/ss.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/protocols/vless.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/037.txt",
"https://raw.githubusercontent.com/chenzhihan1751-cyber/node-sub-zixf/HEAD/sub/base64.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/protocols/vless.txt",
"https://raw.githubusercontent.com/Freedom-Guard-Builder/Freedom-Finder/main/out/channels/PSG.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_012.txt",
"https://raw.githubusercontent.com/morpheusadam/v2ray-config/main/subs/bundles/iran.txt",
"https://raw.githubusercontent.com/pie-with-jam/5ubscrpt10n-Reborn/main/mini/m1n1-5ub-13.txt",
"https://raw.githubusercontent.com/MahanKenway/Freedom-V2Ray/HEAD/configs/trojan_sub.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/025.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/na/mixed",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/NL.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/10ium-V2Hub3-trojan",
"https://raw.githubusercontent.com/SoliSpirit/SolVPN/main/all_configs.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/023.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/countries/us.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/countries/us.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/NL.txt",
"https://raw.githubusercontent.com/Mokafela/Config-Finder/master/split/sub-ALL.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/10ium-telegram-configs-collector-trojan",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/SoliSpirit-v2ray-configs-trojan.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/002.txt",
"https://raw.githubusercontent.com/myominn062-svg/mk-studio-vpn-service/main/trojan_configs.txt",
"https://raw.githubusercontent.com/pie-with-jam/PulseProxy/main/githubmirror/30.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/DE.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_003.txt",
"https://raw.githubusercontent.com/YawStar/Proxy-Hunter/refs/heads/main/configs/proxy_configs_deduplicated.txt",
"https://raw.githubusercontent.com/MrTelepathic/v2ray-sub/refs/heads/main/configs.txt",
"https://raw.githubusercontent.com/pog7x/vpn-configs/refs/heads/master/githubmirror/10.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/024.txt",
"https://raw.githubusercontent.com/morpheusadam/v2ray-config/main/subs/bundles/shadowsocks.txt",
"https://raw.githubusercontent.com/sakha1370/OpenRay/main/output/kind/trojan.txt",
"https://raw.githubusercontent.com/chenzhihan1751-cyber/node-sub-zixf/main/sub/v2ray.txt",
"https://raw.githubusercontent.com/Argh94/V2RayAutoConfig/refs/heads/main/configs/CentralAfricanRepublic.txt",
"https://raw.githubusercontent.com/cyrusalbert/ArashOnline-Public/main/arashonline.txt#ArashOnline-Public",
"https://raw.githubusercontent.com/miraali1372/mirsub/main/subscription.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/019.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-VpnClashFaCollector-trojan.txt",
"https://raw.githubusercontent.com/drmikecrypto/PulseConfigs/main/verified/configs_base64.txt",
"https://raw.githubusercontent.com/Surfboardv2ray/v2ray-worker-sub/refs/heads/master/providers/providers",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_007.txt",
"https://raw.githubusercontent.com/thealiiakbarii-ai/VCC/main/configs/lite.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_009.txt",
"https://raw.githubusercontent.com/kort0881/vpn-vless-configs-russia/main/data/githubmirror/clean/hysteria2.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/subscribe/protocols/trojan",
"https://raw.githubusercontent.com/MahanKenway/Freedom-V2Ray/main/configs/vless_sub.txt",
"https://raw.githubusercontent.com/MahanKenway/Freedom-V2Ray/HEAD/configs/vless.txt",
"https://raw.githubusercontent.com/ninjastrikers/Nexus-nodes/main/configs/all.txt",
"https://raw.githubusercontent.com/drmikecrypto/PulseConfigs/HEAD/verified/configs_base64.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/017.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/datacenters/fastly.txt",
"https://raw.githubusercontent.com/rtwo2/FastNodes/main/sub/countries/MT.txt",
"https://raw.githubusercontent.com/Danialsamadi/v2go/main/Sub1.txt",
"https://raw.githubusercontent.com/aqayerez/MatnOfficial-VPN/refs/heads/main/MatnOfficial",
"https://raw.githubusercontent.com/aqayerez/MatnOfficial-VPN/refs/heads/main/MatnOfficial#MatnOfficial",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_002.txt",
"https://raw.githubusercontent.com/lorenzazy7kenyon/free-vpn-subscriptions/main/output/v2ray-base64.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/lt/mixed",
"https://raw.githubusercontent.com/drmikecrypto/PulseConfigs/HEAD/verified/configs.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/main/config/tcp-pass/batch_001.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/ph/mixed",
"https://raw.githubusercontent.com/3inker/v2ray-subscription/main/subs/all_not_ru.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/10ium-V2Hub3-vless",
"https://raw.githubusercontent.com/hamedcode/port-based-v2ray-configs/main/detailed/vless/80.txt",
"https://raw.githubusercontent.com/kort0881/vpn-checker-backend/main/checked/RU_Best/ru_white_part3.txt",
"https://raw.githubusercontent.com/rtwo2/FastNodes/main/sub/countries/EE.txt",
"https://vless.svinakraft.workers.dev/vless.txt",
"https://raw.githubusercontent.com/mrdevmohamed/v2ray-configs/main/All_Configs_base64_Sub.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/0xRadikal-Free-v2ray-secure.txt",
"https://gh-proxy.com/https://raw.githubusercontent.com/chenzhihan1751-cyber/node-sub-zixf/main/sub/base64.txt",
"https://raw.githubusercontent.com/6b3478/telegram-configs-collector2/main/countries/si/mixed",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/roosterkid-openproxylist-V2RAY_RAW.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/003.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/0xRadikal-Free-v2ray-secure.txt",
"https://raw.githubusercontent.com/ZendanTeam/SS44-sub/main/SS44.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/countries/SC.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/countries/SC.txt",
"https://raw.githubusercontent.com/ninjastrikers/Nexus-nodes/main/configs/vless.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/split/datacenters/fastly.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/022.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/007.txt",
"https://raw.githubusercontent.com/chenzhihan1751-cyber/node-sub-zixf/main/sub/base64.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/base64/split/tcp.txt",
"https://raw.githubusercontent.com/arg9244/V2R-Subs/HEAD/subs/1000/027.txt",
"https://raw.githubusercontent.com/pie-with-jam/5ubscrpt10n-Reborn/main/mini/m1n1-5ub-11.txt",
"https://raw.githubusercontent.com/Delta-Kronecker/V2ray-Config/refs/heads/main/config/tcp-pass/batch_014.txt",
"https://vless.svinakraft.workers.dev/fastest.txt",
"https://raw.githubusercontent.com/pie-with-jam/PulseProxy/main/githubmirror/13.txt",
"https://raw.githubusercontent.com/svinakraft-maker/FlareFeed/main/public/fastest.txt",
"https://raw.githubusercontent.com/gbcwror/v2ray-tester/HEAD/configs/vless/vless-1.txt",
"https://raw.githubusercontent.com/10Dream/sub-mod/main/sub/normal/flaafix-AetrisVPN-black-list-configs.txt",
    "https://github.com/miladtahanian/Config-Collector/raw/refs/heads/main/mixed_iran.txt",
    "https://github.com/10Dream/sub-mod/raw/refs/heads/main/sub/normal/0xRadikal-Free-v2ray-fast.txt",
    "https://github.com/0xRadikal/Free-v2ray-Configs/raw/refs/heads/main/all/configs.txt",
    "https://github.com/MatinGhanbari/v2ray-configs/raw/refs/heads/main/subscriptions/v2ray/all_sub.txt",
"https://github.com/Alirewa/V2ray-Configs/raw/refs/heads/main/config.txt",
    "https://raw.githubusercontent.com/ashah404/V2rayCollector/refs/heads/main/subscribe/layers/ipv4",
    "https://github.com/0xRadikal/Free-v2ray-Configs/raw/refs/heads/main/all/configs.txt",
    "https://github.com/barry-far/V2ray-Config/raw/refs/heads/main/All_Configs_Sub.txt",
    "https://github.com/MatinGhanbari/v2ray-configs/raw/refs/heads/main/subscriptions/v2ray/all_sub.txt",
    "https://github.com/morpheusadam/v2ray-config/raw/refs/heads/main/subs/bundles/all.txt",
     
];

const FETCH_TIMEOUT_MS = 30_000;
const CONCURRENCY_LIMIT = 30;

function timeoutSignal(ms) {
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
    return AbortSignal.timeout(ms);
  }
  const controller = new AbortController();
  setTimeout(() => controller.abort(), ms);
  return controller.signal;
}

function isPrintableText(text) {
  if (!text) return false;
  const cleaned = text.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  return cleaned.length / text.length > 0.9;
}

function decodeIfBase64(text) {
  try {
    const cleaned = text.trim().replace(/\s+/g, '');
    const normalized = cleaned.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');
    const decoded = Buffer.from(padded, 'base64').toString('utf8');

    if (!isPrintableText(decoded)) return text;

    if (
      decoded.includes('vless://') ||
      decoded.includes('trojan://') ||
      decoded.includes('vmess://')
    ) {
      return decoded;
    }
  } catch (_) {}

  return text;
}

function b64DecodeUtf8(b64) {
  try {
    b64 = b64.trim().replace(/\s/g, '');
    b64 += '='.repeat((4 - (b64.length % 4)) % 4);
    return Buffer.from(b64, 'base64').toString('utf8');
  } catch {
    return null;
  }
}

function b64EncodeUtf8(str) {
  return Buffer.from(str, 'utf8').toString('base64');
}

async function fetchWithLimit(urls, limit) {
  const results = [];
  for (let i = 0; i < urls.length; i += limit) {
    const batch = urls.slice(i, i + limit);
    const batchResults = await Promise.allSettled(
      batch.map((url) =>
        fetch(url, {
          headers: { 'user-agent': 'Mozilla/5.0' },
          signal: timeoutSignal(FETCH_TIMEOUT_MS),
        })
          .then((res) => {
            if (!res.ok) {
              console.warn(`[FAIL ${res.status}] ${url}`);
              return '';
            }
            return res.text();
          })
          .catch((err) => {
            console.warn(`[ERR] ${url} — ${err?.message ?? String(err)}`);
            return '';
          })
      )
    );
    results.push(...batchResults);
  }
  return results;
}

async function main() {
  const results = await fetchWithLimit(sourceUrls, CONCURRENCY_LIMIT);

  const texts = results
    .filter((r) => r.status === 'fulfilled' && r.value)
    .map((r) => r.value);

  if (texts.length === 0) {
    console.error('⚠️ All sources failed to fetch.');
  }

  const filteredConfigs = [];
  
  // ============================================================
  // Sets ديال الفلترة (Dedupe)
  // ============================================================
  const seenVless = new Set();
  const seenVmess = new Set();
  const seenTrojan = new Set();

  for (const text of texts) {
    let decodedText = text;

    if (
      !text.includes('vless://') &&
      !text.includes('trojan://') &&
      !text.includes('vmess://')
    ) {
      decodedText = decodeIfBase64(text);
    }

    const lines = decodedText.split(/\r?\n/);

    for (let line of lines) {
      line = line.trim();
      if (!line) continue;

      // ==========================================
      // 1. VMess
      // ==========================================
      if (line.startsWith('vmess://')) {
        try {
          const cleanLine = line.split('#')[0];
          const b64 = cleanLine.slice(8).trim();
          const jsonStr = b64DecodeUtf8(b64);
          if (!jsonStr) continue;

          const config = JSON.parse(jsonStr);

          if (
            String(config.net || '').toLowerCase() !== 'ws' ||
            String(config.tls || '').toLowerCase() !== 'tls' ||
            parseInt(config.port, 10) !== 443
          ) {
            continue;
          }

          // ✅ فلترة التكرار حسب الـ ID فقط
          const vmessId = String(config.id || '').toLowerCase().trim();
          if (!vmessId || seenVmess.has(vmessId)) continue;
          seenVmess.add(vmessId);

          // 🔵 تغيير الـ IP إلى 104.18.27.137
          if (!config.add) continue;
          config.add = '104.18.27.137';

          filteredConfigs.push('vmess://' + b64EncodeUtf8(JSON.stringify(config)));
        } catch (_) {}
        continue;
      }

      // ==========================================
      // 2. VLESS / Trojan
      // ==========================================
      const cleanLine = line.split('#')[0].trim();
      if (
        !cleanLine.startsWith('vless://') &&
        !cleanLine.startsWith('trojan://')
      ) {
        continue;
      }

      try {
        const url = new URL(cleanLine);
        const protocol = url.protocol.replace(':', '').toLowerCase();
        const port = url.port === '' ? 443 : parseInt(url.port, 10);

        if (
          (protocol !== 'vless' && protocol !== 'trojan') ||
          url.searchParams.get('type') !== 'ws' ||
          url.searchParams.get('security') !== 'tls' ||
          port !== 443
        ) {
          continue;
        }

        const username = url.username.toLowerCase().trim();
        if (!username) continue;

        // ✅ فلترة VLESS حسب الـ UUID فقط
        if (protocol === 'vless') {
          if (seenVless.has(username)) continue;
          seenVless.add(username);
        }

        // ✅ فلترة Trojan حسب الـ Password فقط
        if (protocol === 'trojan') {
          if (seenTrojan.has(username)) continue;
          seenTrojan.add(username);
        }

        // 🔵 تغيير الـ IP إلى 104.18.27.137
        url.hostname = '104.18.27.137';

        let finalConfig = url.toString();
        const originalRemark = line.split('#')[1];
        if (originalRemark) finalConfig += `#${originalRemark}`;

        filteredConfigs.push(finalConfig);
      } catch (_) {}
    }
  }

  if (filteredConfigs.length === 0) {
    console.error('⚠️ No configs found! All sources failed or filter too strict.');
    try {
      const old = await fs.readFile('sub.txt', 'utf8');
      if (old.trim().length > 0) {
        console.warn('ℹ️ Keeping existing sub.txt to avoid wiping the subscription.');
        return;
      }
    } catch (_) {}
    process.exit(1);
  }

  await fs.writeFile('sub.txt', filteredConfigs.join('\n'), 'utf8');
  console.log(`✅ Saved ${filteredConfigs.length} configs to sub.txt`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
