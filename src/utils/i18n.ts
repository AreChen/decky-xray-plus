/**
 * Minimal i18n for the QAM UI (EN / RU / ZH).
 *
 * The language is detected once from the Steam client locale
 * (`navigator.language`) — `ru*` → Russian, zh → Chinese, otherwise English. There is no
 * runtime toggle here (unlike the web admin panel), so `t()` is a pure
 * function and components need no re-render wiring. A missing key falls back
 * to English, then to the key itself.
 */

export type Lang = 'en' | 'ru' | 'zh';

type Dict = Record<string, string>;

const en: Dict = {
  'common.loading': 'Loading…',
  'status.title': 'Connection status',
  'status.connected': 'Connected',
  'status.connecting': 'Connecting...',
  'status.error': 'Error',
  'status.blocked': 'Blocked (Kill Switch)',
  'status.disconnected': 'Disconnected',
  'status.uptime': 'Uptime',
  'status.connectedAt': 'Connected at',
  'status.speed': 'Speed',
  'status.total': 'total',
  'status.errorLabel': 'Error',
  'status.killSwitch': 'Kill Switch',
  'status.blockedMsg': 'All traffic is blocked. Reconnect to restore.',

  'conn.enable': 'Enable connection',
  'conn.blockedDesc': 'Kill switch is active. Disable it to reconnect.',
  'conn.connecting': 'Connecting…',
  'conn.disconnecting': 'Disconnecting…',
  'conn.active': 'Proxy is active.',
  'conn.inactive': 'Proxy is inactive',
  'conn.toggleFail': 'Failed to toggle connection',
  'conn.netErr': 'Network error. Please check your connection and try again.',
  'conn.errorLabel': 'Error:',
  'conn.ksActiveLabel': 'Kill Switch Active:',
  'conn.ksActiveMsg': 'Connection is blocked. Please disable kill switch first.',

  'servers.offline': 'offline',
  'servers.unnamed': 'Unnamed server',
  'servers.ping': 'Ping',
  'servers.pingAll': 'Ping All',
  'servers.pingSelect': 'Select a server to ping',
  'servers.pingFailed': 'Latency test failed. Please try again.',
  'servers.refreshFailed': 'Could not refresh server results.',
  'servers.server': 'Server',
  'servers.select': 'Select a server',

  'tabs.connection': 'Connection',
  'tabs.config': 'Config',
  'tabs.options': 'Options',
  'setup.title': 'Setup',
  'layout.status': 'Status',
  'layout.reset': 'Reset configuration',
  'layout.helpStatus': 'Help: status',
  'layout.helpReset': 'Help: reset configuration',

  'common.netErr': 'Network error. Please check your connection and try again.',
  'common.errorLabel': 'Error:',

  'tun.title': 'TUN Mode',
  'tun.help': 'Help: TUN mode',
  'tun.enable': 'Enable TUN Mode',
  'tun.enableDesc': 'Routes all system traffic through the proxy.',
  'tun.privReqLabel': 'Privileges Required:',
  'tun.privReqMsg': 'TUN mode requires elevated privileges.',
  'tun.privSteps':
    'Please complete the installation steps to enable TUN mode. See INSTALLATION.md for details.',
  'tun.checking': 'Checking...',
  'tun.checkPriv': 'Check Privileges',
  'tun.checkFail': 'Failed to check privileges. Please try again.',
  'tun.toggleFail': 'Failed to toggle TUN mode',
  'tun.enabled': '✓ TUN Mode Enabled',
  'tun.activeOn': 'Active on interface: {iface}',
  'tun.connectToActivate': 'Connect to proxy to activate TUN mode.',
  'tun.disabling': 'Disabling TUN mode...',
  'tun.enabling': 'Enabling TUN mode...',

  'ks.title': 'Kill Switch',
  'ks.help': 'Help: Kill switch',
  'ks.enable': 'Enable Kill Switch',
  'ks.enableDesc': 'Blocks all traffic if the proxy disconnects unexpectedly.',
  'ks.toggleFail': 'Failed to toggle kill switch',
  'ks.deactivateFail': 'Failed to deactivate kill switch',
  'ks.activeTitle': '⚠️ KILL SWITCH ACTIVE',
  'ks.activeMsg':
    'All system traffic is currently blocked. This happened because the proxy disconnected unexpectedly.',
  'ks.activatedAt': 'Activated at: {time}',
  'ks.deactivating': 'Deactivating...',
  'ks.deactivate': 'Deactivate Kill Switch',
  'ks.enabledTitle': '✓ Kill Switch Enabled',
  'ks.enabledMsg': 'Traffic will be blocked if the proxy disconnects unexpectedly.',
  'ks.disabling': 'Disabling kill switch...',
  'ks.enabling': 'Enabling kill switch...',

  'import.saving': 'Saving…',
  'import.save': 'Save configuration',
  'import.shareLink': 'Share link',
  'import.shareDesc':
    'Paste a vless://, vmess://, trojan://, ss://, socks://, hysteria2:// or tuic:// link, or a subscription URL (https://). We validate it before saving.',
  'import.helpShare': 'Help: share link',
  'import.successLabel': 'Success:',
  'import.saveDesc': 'Save the link and switch to the configured layout.',

  'qr.title': 'Import via QR',
  'qr.help': 'Help: QR import',
  'qr.loading': 'Loading import address…',
  'qr.desc': 'Scan with your phone or open the link below to import your proxy configuration.',
  'qr.importUrl': 'Import URL',
  'qr.token': 'Import token',
  'qr.helpLan': 'Help: LAN address',

  'admin.title': 'Admin panel',
  'admin.help': 'Help: admin panel',
  'admin.loading': 'Loading admin panel address…',
  'admin.desc': 'Scan with your phone to manage the proxy from a browser on the same network.',
  'admin.url': 'Admin URL',
  'admin.lan': 'Allow LAN access',
  'admin.lanDesc':
    'Let phones and PCs on your network open the panel and QR import page. ' +
    'Off restricts them to this Deck only.',
  'admin.lanOffNote':
    'LAN access is off — the panel and import page are reachable only from this Deck.',
  'admin.lanFail': 'Failed to change LAN access',

  'summary.valid': 'Valid',
  'summary.invalid': 'Invalid',
  'summary.name': 'Name',
  'summary.endpoint': 'Endpoint',
  'summary.status': 'Status',
  'summary.validationError': 'Validation error',
  'summary.source': 'Source',

  'reset.resetting': 'Resetting…',
  'reset.reset': 'Reset configuration',
  'reset.disabledDesc': 'Disconnect before resetting configuration.',
  'reset.desc': 'Clears the saved proxy link and returns to setup.',
  'reset.fail': 'Failed to reset configuration',
  'reset.netErr': 'Network error. Please try again.',

  'help.setup.qr_import.title': 'QR import',
  'help.setup.qr_import.body':
    'Scan the QR code with your phone to open the import page on the same LAN.',
  'help.setup.lan_address.title': 'LAN address',
  'help.setup.lan_address.body': 'Open the import URL from a device on the same local network.',
  'help.setup.vless_link.title': 'Share link',
  'help.setup.vless_link.body':
    'Paste a vless://, vmess://, trojan://, ss://, socks://, hysteria2:// or tuic:// link, or a subscription URL (https://). Invalid links are rejected and do not overwrite a valid config. socks:// sends credentials unencrypted — use it only for your own proxy on a network you trust.',
  'help.configured.status.title': 'Status meanings',
  'help.configured.status.body':
    'Connected: proxy active. Connecting: starting up. Blocked: kill switch active. Disconnected: idle.',
  'help.configured.reset.title': 'Reset configuration',
  'help.configured.reset.body':
    'Clears the saved configuration and returns to setup. Disabled while the connection is active.',
  'help.options.tun_mode.title': 'TUN mode',
  'help.options.tun_mode.body':
    'Routes all system traffic through the proxy. Requires elevated privileges from INSTALLATION.md.',
  'help.options.kill_switch.title': 'Kill switch',
  'help.options.kill_switch.body':
    'Blocks all traffic if the proxy disconnects unexpectedly. Enable only if you want strict leak prevention.',
  'help.options.admin_panel.title': 'Admin panel',
  'help.options.admin_panel.body':
    'Full management UI in a browser on the same LAN. The QR code embeds a per-install access token - do not share it.',
};

const ru: Dict = {
  'common.loading': 'Загрузка…',
  'status.title': 'Статус подключения',
  'status.connected': 'Подключено',
  'status.connecting': 'Подключение…',
  'status.error': 'Ошибка',
  'status.blocked': 'Заблокировано (Kill Switch)',
  'status.disconnected': 'Отключено',
  'status.uptime': 'В сети',
  'status.connectedAt': 'Подключено в',
  'status.speed': 'Скорость',
  'status.total': 'всего',
  'status.errorLabel': 'Ошибка',
  'status.killSwitch': 'Kill Switch',
  'status.blockedMsg': 'Весь трафик заблокирован. Переподключитесь для восстановления.',

  'conn.enable': 'Подключение',
  'conn.blockedDesc': 'Kill switch активен. Отключите его для переподключения.',
  'conn.connecting': 'Подключение…',
  'conn.disconnecting': 'Отключение…',
  'conn.active': 'Прокси активен.',
  'conn.inactive': 'Прокси неактивен',
  'conn.toggleFail': 'Не удалось переключить подключение',
  'conn.netErr': 'Ошибка сети. Проверьте подключение и повторите попытку.',
  'conn.errorLabel': 'Ошибка:',
  'conn.ksActiveLabel': 'Kill Switch активен:',
  'conn.ksActiveMsg': 'Подключение заблокировано. Сначала отключите kill switch.',

  'servers.offline': 'недоступен',
  'servers.unnamed': 'Без имени',
  'servers.ping': 'Пинг',
  'servers.pingAll': 'Пинговать все',
  'servers.pingSelect': 'Выберите сервер для проверки',
  'servers.pingFailed': 'Не удалось проверить задержку. Повторите попытку.',
  'servers.refreshFailed': 'Не удалось обновить результаты серверов.',
  'servers.server': 'Сервер',
  'servers.select': 'Выберите сервер',

  'tabs.connection': 'Подключение',
  'tabs.config': 'Конфиг',
  'tabs.options': 'Опции',
  'setup.title': 'Настройка',
  'layout.status': 'Статус',
  'layout.reset': 'Сброс конфигурации',
  'layout.helpStatus': 'Справка: статус',
  'layout.helpReset': 'Справка: сброс конфигурации',

  'common.netErr': 'Ошибка сети. Проверьте подключение и повторите попытку.',
  'common.errorLabel': 'Ошибка:',

  'tun.title': 'Режим TUN',
  'tun.help': 'Справка: режим TUN',
  'tun.enable': 'Включить режим TUN',
  'tun.enableDesc': 'Направляет весь системный трафик через прокси.',
  'tun.privReqLabel': 'Требуются права:',
  'tun.privReqMsg': 'Режиму TUN нужны повышенные права.',
  'tun.privSteps':
    'Выполните шаги установки, чтобы включить режим TUN. Подробности в INSTALLATION.md.',
  'tun.checking': 'Проверка…',
  'tun.checkPriv': 'Проверить права',
  'tun.checkFail': 'Не удалось проверить права. Повторите попытку.',
  'tun.toggleFail': 'Не удалось переключить режим TUN',
  'tun.enabled': '✓ Режим TUN включён',
  'tun.activeOn': 'Активен на интерфейсе: {iface}',
  'tun.connectToActivate': 'Подключитесь к прокси, чтобы активировать режим TUN.',
  'tun.disabling': 'Отключение режима TUN…',
  'tun.enabling': 'Включение режима TUN…',

  'ks.title': 'Kill Switch',
  'ks.help': 'Справка: Kill switch',
  'ks.enable': 'Включить Kill Switch',
  'ks.enableDesc': 'Блокирует весь трафик при внезапном отключении прокси.',
  'ks.toggleFail': 'Не удалось переключить kill switch',
  'ks.deactivateFail': 'Не удалось отключить kill switch',
  'ks.activeTitle': '⚠️ KILL SWITCH АКТИВЕН',
  'ks.activeMsg': 'Весь системный трафик заблокирован — прокси внезапно отключился.',
  'ks.activatedAt': 'Активирован: {time}',
  'ks.deactivating': 'Отключение…',
  'ks.deactivate': 'Отключить Kill Switch',
  'ks.enabledTitle': '✓ Kill Switch включён',
  'ks.enabledMsg': 'Трафик будет заблокирован при внезапном отключении прокси.',
  'ks.disabling': 'Отключение kill switch…',
  'ks.enabling': 'Включение kill switch…',

  'import.saving': 'Сохранение…',
  'import.save': 'Сохранить конфигурацию',
  'import.shareLink': 'Ссылка',
  'import.shareDesc':
    'Вставьте ссылку vless://, vmess://, trojan://, ss://, socks://, hysteria2:// или tuic:// либо URL подписки (https://). Мы проверим её перед сохранением.',
  'import.helpShare': 'Справка: ссылка',
  'import.successLabel': 'Успех:',
  'import.saveDesc': 'Сохранить ссылку и перейти к настроенному виду.',

  'qr.title': 'Импорт по QR',
  'qr.help': 'Справка: импорт по QR',
  'qr.loading': 'Загрузка адреса импорта…',
  'qr.desc': 'Отсканируйте телефоном или откройте ссылку ниже, чтобы импортировать конфигурацию.',
  'qr.importUrl': 'Ссылка импорта',
  'qr.token': 'Токен импорта',
  'qr.helpLan': 'Справка: адрес в сети',

  'admin.title': 'Панель управления',
  'admin.help': 'Справка: панель управления',
  'admin.loading': 'Загрузка адреса панели…',
  'admin.desc': 'Отсканируйте телефоном, чтобы управлять прокси из браузера в той же сети.',
  'admin.url': 'Адрес панели',
  'admin.lan': 'Доступ из локальной сети',
  'admin.lanDesc':
    'Разрешить телефонам и ПК в вашей сети открывать панель и страницу QR-импорта. ' +
    'Выкл — доступ только с этого Deck.',
  'admin.lanOffNote': 'Доступ из сети выключен — панель и импорт доступны только с этого Deck.',
  'admin.lanFail': 'Не удалось изменить доступ из сети',

  'summary.valid': 'Действителен',
  'summary.invalid': 'Недействителен',
  'summary.name': 'Имя',
  'summary.endpoint': 'Адрес',
  'summary.status': 'Статус',
  'summary.validationError': 'Ошибка проверки',
  'summary.source': 'Источник',

  'reset.resetting': 'Сброс…',
  'reset.reset': 'Сброс конфигурации',
  'reset.disabledDesc': 'Отключитесь перед сбросом конфигурации.',
  'reset.desc': 'Удаляет сохранённую ссылку и возвращает к настройке.',
  'reset.fail': 'Не удалось сбросить конфигурацию',
  'reset.netErr': 'Ошибка сети. Повторите попытку.',

  'help.setup.qr_import.title': 'Импорт по QR',
  'help.setup.qr_import.body':
    'Отсканируйте QR-код телефоном, чтобы открыть страницу импорта в той же сети.',
  'help.setup.lan_address.title': 'Адрес в сети',
  'help.setup.lan_address.body': 'Откройте ссылку импорта с устройства в той же локальной сети.',
  'help.setup.vless_link.title': 'Ссылка',
  'help.setup.vless_link.body':
    'Вставьте ссылку vless://, vmess://, trojan://, ss://, socks://, hysteria2:// или tuic:// либо URL подписки (https://). Неверные ссылки отклоняются и не затирают рабочую конфигурацию. socks:// передаёт учётные данные без шифрования — используйте только для своего прокси в доверенной сети.',
  'help.configured.status.title': 'Значения статусов',
  'help.configured.status.body':
    'Подключено: прокси активен. Подключение: запуск. Заблокировано: активен kill switch. Отключено: простой.',
  'help.configured.reset.title': 'Сброс конфигурации',
  'help.configured.reset.body':
    'Удаляет сохранённую конфигурацию и возвращает к настройке. Недоступно при активном подключении.',
  'help.options.tun_mode.title': 'Режим TUN',
  'help.options.tun_mode.body':
    'Направляет весь системный трафик через прокси. Требует повышенных прав из INSTALLATION.md.',
  'help.options.kill_switch.title': 'Kill switch',
  'help.options.kill_switch.body':
    'Блокирует весь трафик при внезапном отключении прокси. Включайте только для строгой защиты от утечек.',
  'help.options.admin_panel.title': 'Панель управления',
  'help.options.admin_panel.body':
    'Полноценный интерфейс управления в браузере в той же сети. QR-код содержит персональный токен доступа — не делитесь им.',
};

const zh: Dict = {
  'common.loading': '加载中…',
  'status.title': '连接状态',
  'status.connected': '已连接',
  'status.connecting': '连接中…',
  'status.error': '出错',
  'status.blocked': '已阻断（断网保护）',
  'status.disconnected': '未连接',
  'status.uptime': '连接时长',
  'status.connectedAt': '连接时间',
  'status.speed': '实时速度',
  'status.total': '累计',
  'status.errorLabel': '错误',
  'status.killSwitch': '断网保护',
  'status.blockedMsg': '流量已被阻断，请重新连接以恢复网络。',
  'conn.enable': '启用代理',
  'conn.blockedDesc': '断网保护已触发，请先解除保护再连接。',
  'conn.connecting': '正在连接…',
  'conn.disconnecting': '正在断开…',
  'conn.active': '代理已启用。',
  'conn.inactive': '代理未启用',
  'conn.toggleFail': '切换连接失败',
  'conn.netErr': '网络错误，请检查连接后重试。',
  'conn.errorLabel': '错误：',
  'conn.ksActiveLabel': '断网保护已触发：',
  'conn.ksActiveMsg': '连接已被阻断，请先解除断网保护。',
  'servers.offline': '离线',
  'servers.unnamed': '未命名节点',
  'servers.ping': '测延迟',
  'servers.pingAll': '全部测延迟',
  'servers.pingSelect': '选择要测延迟的节点',
  'servers.pingFailed': '延迟测试失败，请重试。',
  'servers.refreshFailed': '无法刷新节点测试结果。',
  'servers.server': '节点',
  'servers.select': '选择节点',
  'tabs.connection': '连接',
  'tabs.config': '配置',
  'tabs.options': '选项',
  'setup.title': '初始设置',
  'layout.status': '状态',
  'layout.reset': '重置配置',
  'layout.helpStatus': '查看状态说明',
  'layout.helpReset': '查看重置说明',
  'common.netErr': '网络错误，请检查连接后重试。',
  'common.errorLabel': '错误：',
  'tun.title': 'TUN 模式',
  'tun.help': '查看 TUN 模式说明',
  'tun.enable': '启用 TUN 模式',
  'tun.enableDesc': '通过虚拟网卡接管系统流量，按分流规则转发。',
  'tun.privReqLabel': '需要额外权限：',
  'tun.privReqMsg': 'TUN 模式需要网络管理权限。',
  'tun.privSteps': '请按 INSTALLATION.md 中的步骤完成安装。',
  'tun.checking': '正在检查…',
  'tun.checkPriv': '检查权限',
  'tun.checkFail': '权限检查失败，请重试。',
  'tun.toggleFail': '切换 TUN 模式失败',
  'tun.enabled': '✓ 已启用 TUN 模式',
  'tun.activeOn': '当前网卡为 {iface}',
  'tun.connectToActivate': '连接代理后，TUN 模式才会生效。',
  'tun.disabling': '正在关闭 TUN 模式…',
  'tun.enabling': '正在启用 TUN 模式…',
  'ks.title': '断网保护',
  'ks.help': '查看断网保护说明',
  'ks.enable': '启用断网保护',
  'ks.enableDesc': '代理意外断开时阻断流量，避免意外直连。',
  'ks.toggleFail': '切换断网保护失败',
  'ks.deactivateFail': '解除断网保护失败',
  'ks.activeTitle': '⚠️ 断网保护已触发',
  'ks.activeMsg': '代理意外断开，系统流量已被阻断。',
  'ks.activatedAt': '触发时间：{time}',
  'ks.deactivating': '正在解除…',
  'ks.deactivate': '解除断网保护',
  'ks.enabledTitle': '✓ 已启用断网保护',
  'ks.enabledMsg': '代理意外断开时将阻断网络流量。',
  'ks.disabling': '正在关闭断网保护…',
  'ks.enabling': '正在启用断网保护…',
  'import.saving': '正在保存…',
  'import.save': '保存配置',
  'import.shareLink': '分享链接',
  'import.shareDesc':
    '粘贴 VLESS、VMess、Trojan、Shadowsocks、SOCKS、Hysteria2、TUIC 分享链接或 HTTPS 订阅地址。保存前将自动校验。',
  'import.helpShare': '查看分享链接说明',
  'import.successLabel': '已完成：',
  'import.saveDesc': '保存链接并进入连接面板。',
  'qr.title': '扫码导入',
  'qr.help': '查看扫码导入说明',
  'qr.loading': '正在获取导入地址…',
  'qr.desc': '用手机扫码或打开下方链接导入代理配置。',
  'qr.importUrl': '导入地址',
  'qr.token': '导入令牌',
  'qr.helpLan': '查看局域网地址说明',
  'admin.title': '管理面板',
  'admin.help': '查看管理面板说明',
  'admin.loading': '正在获取管理地址…',
  'admin.desc': '用同一局域网内的手机扫码，在浏览器中管理代理。',
  'admin.url': '管理地址',
  'admin.lan': '允许局域网访问',
  'admin.lanDesc': '允许同一网络内的手机和电脑打开管理面板和导入页面。关闭后仅限本机访问。',
  'admin.lanOffNote': '局域网访问已关闭，管理面板和导入页面仅限本机访问。',
  'admin.lanFail': '修改局域网访问权限失败',
  'summary.valid': '有效',
  'summary.invalid': '无效',
  'summary.name': '名称',
  'summary.endpoint': '服务器地址',
  'summary.status': '状态',
  'summary.validationError': '校验错误',
  'summary.source': '来源',
  'reset.resetting': '正在重置…',
  'reset.reset': '重置配置',
  'reset.disabledDesc': '请先断开代理连接。',
  'reset.desc': '清除已保存的代理链接，返回初始设置。',
  'reset.fail': '重置配置失败',
  'reset.netErr': '网络错误，请重试。',
  'help.setup.qr_import.title': '扫码导入',
  'help.setup.qr_import.body': '请用同一局域网内的手机扫描二维码，打开导入页面。',
  'help.setup.lan_address.title': '局域网地址',
  'help.setup.lan_address.body': '在同一局域网内的设备上打开导入地址。',
  'help.setup.vless_link.title': '分享链接',
  'help.setup.vless_link.body':
    '粘贴节点分享链接或 HTTPS 订阅地址。无效链接不会覆盖现有配置。SOCKS 会明文发送凭据，请仅在可信网络中连接自己的代理。',
  'help.configured.status.title': '状态说明',
  'help.configured.status.body':
    '已连接表示代理运行中，连接中表示正在启动，已阻断表示断网保护已触发，未连接表示代理空闲。',
  'help.configured.reset.title': '重置配置',
  'help.configured.reset.body': '清除当前配置并返回初始设置。请先断开连接。',
  'help.options.tun_mode.title': 'TUN 模式',
  'help.options.tun_mode.body':
    '让游戏等应用的系统流量按分流规则转发。请按 INSTALLATION.md 中的说明授予必要权限。',
  'help.options.kill_switch.title': '断网保护',
  'help.options.kill_switch.body': '代理意外断开时阻断流量。如果需要防止意外直连，可开启此选项。',
  'help.options.admin_panel.title': '管理面板',
  'help.options.admin_panel.body':
    '在同一网络内的浏览器中管理节点和设置。二维码含有访问令牌，请勿分享。',
};

const dicts: Record<Lang, Dict> = { en, ru, zh };

function detectLang(): Lang {
  try {
    const nav = typeof navigator !== 'undefined' ? navigator.language || 'en' : 'en';
    if (/^zh(?:[-_]|$)/i.test(nav)) return 'zh';
    return nav.toLowerCase().startsWith('ru') ? 'ru' : 'en';
  } catch {
    return 'en';
  }
}

export const LANG: Lang = detectLang();

export function t(key: string, params?: Record<string, string | number>): string {
  let value = dicts[LANG][key] ?? en[key] ?? key;
  if (params) {
    for (const name of Object.keys(params)) {
      // split/join rather than String.replace: replace() substitutes only the
      // first occurrence, and it interprets `$&`/`$'`/`` $` `` in the
      // replacement as capture references. Values here include server names,
      // which come from a remote subscription, so they must go in verbatim.
      value = value.split(`{${name}}`).join(String(params[name]));
    }
  }
  return value;
}
