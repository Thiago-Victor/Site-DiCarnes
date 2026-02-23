# 🔍 Troubleshooting - EmailJS não está enviando emails

## ✅ Checklist de Verificação

### 1. Verificar o Campo "To Email" no Template
**Problema mais comum!**

1. Acesse o EmailJS → **Email Templates**
2. Clique no seu template (`template_gj9kl57`)
3. Na aba **"Content"**, procure o campo **"To Email"** (lado direito)
4. **DEVE estar preenchido** com o email de destino (ex: `vendas@dicarnes.com.br`)
5. Se estiver vazio, **preencha e salve** o template

⚠️ **IMPORTANTE:** Este campo é obrigatório e muitas vezes é esquecido!

---

### 2. Verificar o Console do Navegador

1. Abra o site no navegador
2. Pressione **F12** para abrir as ferramentas de desenvolvedor
3. Vá na aba **"Console"**
4. Preencha e envie o formulário
5. **Procure por mensagens de erro** (em vermelho)

**Erros comuns que você pode ver:**

#### ❌ "Invalid template ID"
- **Solução:** Verifique se o Template ID está correto: `template_gj9kl57`
- Confirme no EmailJS → Email Templates → Seu template

#### ❌ "Invalid public key"
- **Solução:** Verifique se a Public Key está correta: `IsOVqSunnO0sozmL9`
- Confirme no EmailJS → Account → Public Key

#### ❌ "Service not found"
- **Solução:** Verifique se o Service ID está correto: `service_qi45nud`
- Confirme no EmailJS → Email Services

#### ❌ "Template variables mismatch"
- **Solução:** Verifique se o template usa as variáveis corretas:
  - `{{name}}`
  - `{{email}}`
  - `{{title}}`
  - `{{message}}`
  - `{{time}}`

---

### 3. Verificar o Histórico de Emails no EmailJS

1. Acesse o EmailJS → **Email History**
2. Veja se há tentativas de envio registradas
3. Se houver erros, eles aparecerão aqui com detalhes

---

### 4. Verificar o Serviço de Email

1. Acesse o EmailJS → **Email Services**
2. Verifique se o serviço `service_qi45nud` está:
   - ✅ **Ativo** (não desativado)
   - ✅ **Conectado** (conexão com Gmail/Outlook funcionando)
   - ✅ **Verificado** (se necessário)

---

### 5. Verificar Limite de Requisições

1. No dashboard do EmailJS, veja o contador no topo
2. Verifique se ainda há requisições disponíveis
3. Plano gratuito: 200 emails/mês
4. Se esgotou, você precisa:
   - Aguardar o próximo mês
   - Ou fazer upgrade do plano

---

### 6. Verificar Pasta de Spam

Mesmo que o EmailJS mostre "enviado com sucesso", o email pode:
- Ir para a **pasta de spam/lixo eletrônico**
- Ser bloqueado pelo provedor de email
- Demorar alguns minutos para chegar

**Solução:**
- Verifique a pasta de spam
- Aguarde alguns minutos
- Tente enviar para outro email para testar

---

### 7. Testar com Console Aberto

Com o console aberto (F12), você verá logs detalhados:

```
Enviando email com os seguintes dados: {...}
Email enviado com sucesso! {...}
```

Ou, se houver erro:
```
❌ Erro detalhado ao enviar email: {...}
Código do erro: 400
Mensagem do erro: Invalid template ID
```

---

## 🔧 Problemas Específicos e Soluções

### Problema: "Mensagem de sucesso aparece, mas email não chega"

**Possíveis causas:**
1. Campo "To Email" vazio no template
2. Email indo para spam
3. Serviço de email desativado
4. Limite de requisições esgotado

**Solução:**
1. Verifique o Email History no EmailJS
2. Confirme que o "To Email" está preenchido
3. Verifique a pasta de spam
4. Teste enviando para outro email

---

### Problema: "Erro aparece no formulário"

**Solução:**
1. Abra o console (F12)
2. Copie a mensagem de erro completa
3. Verifique qual erro específico está acontecendo
4. Siga as soluções acima baseado no erro

---

### Problema: "Nada acontece ao clicar em enviar"

**Solução:**
1. Verifique se o JavaScript está habilitado
2. Abra o console (F12) e veja se há erros
3. Verifique se o pacote `@emailjs/browser` está instalado:
   ```bash
   npm install
   ```

---

## 📝 Teste Rápido

Para testar se está funcionando:

1. **Abra o console** (F12)
2. **Preencha o formulário** com dados de teste
3. **Envie o formulário**
4. **Observe o console** - deve aparecer:
   - `Enviando email com os seguintes dados: {...}`
   - `Email enviado com sucesso! {...}`

Se aparecer erro, copie a mensagem completa e verifique as soluções acima.

---

## 🆘 Ainda não funciona?

Se após seguir todos os passos ainda não funcionar:

1. **Copie a mensagem de erro completa** do console
2. **Verifique o Email History** no EmailJS
3. **Teste o template diretamente** no EmailJS (há um botão "Test" no template)
4. **Verifique se todas as credenciais estão corretas:**
   - Service ID: `service_qi45nud`
   - Template ID: `template_gj9kl57`
   - Public Key: `IsOVqSunnO0sozmL9`

---

## ✅ Configuração Correta Esperada

**No EmailJS Template:**
- Subject: `Contact Us: {{title}}`
- To Email: `vendas@dicarnes.com.br` (ou seu email)
- From Name: `{{name}}`
- From Email: (usar padrão do serviço)
- Reply To: `{{email}}`
- Content: Deve conter `{{name}}`, `{{email}}`, `{{title}}`, `{{message}}`, `{{time}}`

**No Código:**
- Service ID: `service_qi45nud` ✅
- Template ID: `template_gj9kl57` ✅
- Public Key: `IsOVqSunnO0sozmL9` ✅
