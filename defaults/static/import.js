;(function () {
  var TOKEN_KEY = 'xray-decky-import-token'
  var currentToken = null

  var tokenSection = document.getElementById('token-section')
  var tokenForm = document.getElementById('token-form')
  var tokenInput = document.getElementById('token-input')
  var form = document.getElementById('import-form')
  var linkInput = document.getElementById('link')
  var pasteBtn = document.getElementById('paste-btn')
  var saveBtn = document.getElementById('save-btn')
  var errorEl = document.getElementById('error')
  var successEl = document.getElementById('success')

  var zh = /^zh(?:[-_]|$)/i.test(navigator.language || '')
  if (zh) {
    document.documentElement.lang = 'zh-CN'
    document.title = '导入代理配置 – Decky Xray Plus'
    document.querySelector('h1').textContent = '导入代理配置'
    document.querySelector('main > .hint').textContent =
      '粘贴节点分享链接或 HTTPS 订阅地址，点击保存后即可在掌机上使用。'
    document.getElementById('token-heading').textContent = '需要导入令牌'
    tokenSection.querySelector('.hint').textContent = '请扫描掌机上的二维码，或输入二维码下方的导入令牌。'
    tokenForm.querySelector('label').textContent = tokenInput.placeholder = '导入令牌'
    document.getElementById('token-btn').textContent = '继续'
    form.querySelector('label').textContent = '分享链接或订阅地址'
    pasteBtn.title = '从剪贴板粘贴'
    pasteBtn.setAttribute('aria-label', '粘贴')
    saveBtn.textContent = '保存'
  }

  function readStoredToken() {
    try {
      return sessionStorage.getItem(TOKEN_KEY)
    } catch {
      return null
    }
  }

  function writeStoredToken(tok) {
    try {
      sessionStorage.setItem(TOKEN_KEY, tok)
    } catch {
      // Private browsing / restricted storage: keep in-memory fallback only.
    }
  }

  function clearStoredToken() {
    try {
      sessionStorage.removeItem(TOKEN_KEY)
    } catch {
      // Ignore restricted storage errors.
    }
  }

  function clearToken() {
    currentToken = null
    clearStoredToken()
  }

  function setToken(tok) {
    currentToken = tok
    writeStoredToken(tok)
  }

  function showError(msg) {
    successEl.hidden = true
    errorEl.textContent = msg || (zh ? '发生错误' : 'An error occurred')
    errorEl.className = 'message error'
    errorEl.hidden = false
  }

  function showInfo(msg) {
    successEl.hidden = true
    errorEl.textContent = msg
    errorEl.className = 'message info'
    errorEl.hidden = false
  }

  function showSuccess(msg) {
    errorEl.hidden = true
    successEl.textContent = msg || (zh ? '已保存。' : 'Saved.')
    successEl.hidden = false
  }

  function hideMessages() {
    errorEl.hidden = true
    successEl.hidden = true
  }

  function syncTokenUI() {
    if (currentToken) {
      tokenSection.hidden = true
      form.hidden = false
    } else {
      tokenSection.hidden = false
      form.hidden = true
    }
  }

  function isSafeAdminUrl(raw) {
    if (typeof raw !== 'string' || !raw) return false
    if (raw.charAt(0) !== '/' || raw.charAt(1) === '/' || raw.charAt(1) === '\\') {
      return false
    }
    try {
      var parsed = new URL(raw, window.location.origin)
      return parsed.origin === window.location.origin && parsed.pathname === '/admin'
    } catch {
      return false
    }
  }

  function initToken() {
    var rawHash = (window.location.hash || '').replace(/^#/, '')
    var hashParams = new URLSearchParams(rawHash)
    var fromHash = hashParams.get('token')
    if (fromHash) {
      setToken(fromHash)
      hashParams.delete('token')
      var cleanHash = hashParams.toString() ? '#' + hashParams.toString() : ''
      var cleanUrl = window.location.pathname + window.location.search + cleanHash
      window.history.replaceState(null, '', cleanUrl)
    } else {
      var stored = readStoredToken()
      if (stored) {
        currentToken = stored
      }
    }
    syncTokenUI()
  }

  if (tokenForm) {
    tokenForm.addEventListener('submit', function (e) {
      e.preventDefault()
      hideMessages()
      var entered = (tokenInput.value || '').trim()
      if (!entered) {
        showError((zh ? '请输入掌机上显示的导入令牌。' : 'Please enter the import token shown on your Steam Deck.'))
        tokenInput.focus()
        return
      }
      setToken(entered)
      tokenInput.value = ''
      syncTokenUI()
      linkInput.focus()
    })
  }

  pasteBtn.addEventListener('click', function () {
    if (navigator.clipboard && typeof navigator.clipboard.readText === 'function') {
      navigator.clipboard
        .readText()
        .then(function (text) {
          if (text && text.trim()) linkInput.value = text.trim()
        })
        .catch(function () {
          linkInput.focus()
          showInfo('Paste with Ctrl+V (Cmd+V on Mac) in the field.')
        })
    } else {
      linkInput.focus()
      showInfo((zh ? '请在输入框中按 Ctrl+V 粘贴，Mac 用户请按 Cmd+V。' : 'Use Ctrl+V (or Cmd+V on Mac) in the field above to paste.'))
    }
  })

  form.addEventListener('submit', function (e) {
    e.preventDefault()
    hideMessages()
    if (!currentToken) {
      syncTokenUI()
      showError((zh ? '请输入导入令牌或重新扫码。' : 'Please enter the import token or scan the QR code again.'))
      return
    }
    var link = (linkInput.value || '').trim()
    if (!link) {
      showError((zh ? '请输入分享链接或订阅地址。' : 'Please enter a share link'))
      return
    }
    saveBtn.disabled = true
    fetch('/import', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Import-Token': currentToken,
      },
      body: JSON.stringify({ link: link }),
    })
      .then(function (res) {
        return res
          .json()
          .catch(function () {
            return {}
          })
          .then(function (data) {
            return { status: res.status, data: data || {} }
          })
      })
      .then(function (result) {
        var status = result.status
        var data = result.data
        if (status === 200 && data.success) {
          // Server rotated the import token on success; clear stored copy.
          clearToken()
          if (isSafeAdminUrl(data.adminUrl)) {
            showSuccess((zh ? '已保存，正在打开管理面板…' : 'Saved. Opening the admin panel…'))
            setTimeout(function () {
              window.location.assign(data.adminUrl)
            }, 800)
          } else {
            showSuccess((zh ? '已保存。' : 'Saved.'))
          }
        } else if (status === 401) {
          clearToken()
          syncTokenUI()
          showError(
            zh ? '令牌已失效，请重新扫码或输入掌机上显示的令牌。' : data.error ||
              'Import token expired or invalid. Scan the QR code again or enter the token from your Steam Deck.'
          )
        } else if (status === 429) {
          showError(zh ? '尝试次数过多，请稍后重试。' : data.error || 'Too many attempts — try again shortly.')
        } else {
          showError(data.error || (zh ? '请求失败（HTTP ' + status + '）' : 'Request failed (HTTP ' + status + ')'))
        }
      })
      .catch(function () {
        showError((zh ? '网络错误，请检查连接后重试。' : 'Network error'))
      })
      .finally(function () {
        saveBtn.disabled = false
      })
  })

  initToken()
})()
