# 🖥️ Como Usar o Console do Navegador para Testar

## 📋 Passo a Passo Completo

### PASSO 1: Abrir o Console

**No Chrome/Edge:**
1. Pressione a tecla **F12** no teclado
   - OU clique com o botão direito na página → **"Inspecionar"** ou **"Inspect"**
   - OU use o atalho: **Ctrl + Shift + I** (Windows) ou **Cmd + Option + I** (Mac)

2. Uma janela vai abrir na parte inferior ou lateral da tela

3. Clique na aba **"Console"** (ou "Console" em português)

**No Firefox:**
1. Pressione **F12**
2. Clique na aba **"Console"**

**No Safari (Mac):**
1. Primeiro, ative o menu Desenvolvedor:
   - Safari → Preferências → Avançado → Marque "Mostrar menu Desenvolvedor"
2. Depois pressione **Cmd + Option + C**

---

### PASSO 2: Limpar o Console (Opcional)

Antes de testar, é bom limpar o console para ver apenas as mensagens novas:

1. Clique no ícone de **lixeira** 🗑️ no canto superior esquerdo do console
   - OU pressione **Ctrl + L** (Windows) ou **Cmd + K** (Mac)

---

### PASSO 3: Testar o Formulário

1. **Com o console aberto**, vá até a seção de contato do seu site

2. **Preencha o formulário:**
   - Nome: `Teste Console`
   - E-mail: `teste@exemplo.com`
   - Assunto: Selecione qualquer um
   - Mensagem: `Esta é uma mensagem de teste do console`

3. **Clique em "Enviar Mensagem"**

4. **Observe o console** - você verá mensagens aparecendo em tempo real!

---

### PASSO 4: Interpretar as Mensagens do Console

#### ✅ **Se funcionou corretamente, você verá:**

```
Enviando email com os seguintes dados: {
  serviceId: "service_qi45nud",
  templateId: "template_gj9kl57",
  formData: {
    name: "Teste Console",
    email: "teste@exemplo.com",
    subject: "Consulta Geral",
    message: "Esta é uma mensagem de teste do console"
  }
}
Email enviado com sucesso! {status: 200, text: "OK"}
```

**O que significa:**
- ✅ O código está funcionando
- ✅ O EmailJS recebeu a requisição
- ✅ Status 200 = sucesso
- ⚠️ Mas ainda precisa verificar se o email chegou na caixa de entrada

---

#### ❌ **Se houver erro, você verá algo como:**

```
Enviando email com os seguintes dados: {...}
❌ Erro detalhado ao enviar email: Error: ...
Código do erro: 400
Mensagem do erro: Invalid template ID
Status HTTP: 400
```

**O que significa:**
- ❌ Algo deu errado
- O código do erro indica o tipo de problema
- A mensagem explica o que está errado

---

### PASSO 5: Tipos de Erros Comuns

#### Erro 400 - "Invalid template ID"
```
Código do erro: 400
Mensagem do erro: Invalid template ID
```

**O que fazer:**
- Verifique se o Template ID está correto: `template_gj9kl57`
- Confirme no EmailJS → Email Templates

---

#### Erro 400 - "Invalid public key"
```
Código do erro: 400
Mensagem do erro: Invalid public key
```

**O que fazer:**
- Verifique se a Public Key está correta: `IsOVqSunnO0sozmL9`
- Confirme no EmailJS → Account → Public Key

---

#### Erro 400 - "Service not found"
```
Código do erro: 400
Mensagem do erro: Service not found
```

**O que fazer:**
- Verifique se o Service ID está correto: `service_qi45nud`
- Confirme no EmailJS → Email Services

---

#### Erro 400 - "Template variables mismatch"
```
Código do erro: 400
Mensagem do erro: Template variables mismatch
```

**O que fazer:**
- Verifique se o template no EmailJS usa as variáveis corretas:
  - `{{name}}`
  - `{{email}}`
  - `{{title}}`
  - `{{message}}`
  - `{{time}}`

---

#### Erro 429 - "Too many requests"
```
Código do erro: 429
Mensagem do erro: Too many requests
```

**O que fazer:**
- Você excedeu o limite de 200 emails/mês (plano gratuito)
- Aguarde o próximo mês ou faça upgrade

---

### PASSO 6: Copiar Informações do Erro

Se houver erro, você pode copiar as informações:

1. **Clique com o botão direito** na mensagem de erro no console
2. Selecione **"Copy"** ou **"Copiar"**
3. Cole em um documento para análise

Ou você pode:
1. **Selecionar o texto** do erro
2. **Copiar** (Ctrl+C)
3. **Colar** em algum lugar para compartilhar

---

### PASSO 7: Filtrar Mensagens do Console

O console pode mostrar muitas mensagens. Para ver apenas as do EmailJS:

1. No campo de **filtro** do console (barra de busca no topo)
2. Digite: `email` ou `EmailJS` ou `Enviando`
3. Isso vai mostrar apenas as mensagens relacionadas

---

## 🎯 Teste Rápido - Checklist

- [ ] Abri o console (F12)
- [ ] Cliquei na aba "Console"
- [ ] Limpei o console (opcional)
- [ ] Preenchi o formulário de contato
- [ ] Cliquei em "Enviar Mensagem"
- [ ] Observei as mensagens no console
- [ ] Verifiquei se apareceu "Email enviado com sucesso!"
- [ ] Se apareceu erro, copiei a mensagem completa

---

## 📸 O que Você Deve Ver

### Console Limpo (antes de enviar):
```
(console vazio ou com outras mensagens do site)
```

### Ao Clicar em Enviar (sucesso):
```
Enviando email com os seguintes dados: {...}
Email enviado com sucesso! {status: 200, text: "OK"}
```

### Ao Clicar em Enviar (erro):
```
Enviando email com os seguintes dados: {...}
❌ Erro detalhado ao enviar email: Error: Invalid template ID
Código do erro: 400
Mensagem do erro: Invalid template ID
Status HTTP: 400
```

---

## 💡 Dicas Úteis

1. **Mantenha o console aberto** enquanto testa
2. **Não feche o console** até terminar o teste
3. **Leia todas as mensagens** - podem haver múltiplos erros
4. **Copie os erros** se precisar de ajuda
5. **Teste várias vezes** para ver se o erro é consistente

---

## 🆘 Precisa de Ajuda?

Se você ver algum erro no console:
1. **Copie a mensagem completa** do erro
2. **Tire um print** da tela do console (se possível)
3. **Me envie** essas informações para eu ajudar a resolver

---

## ✅ Próximos Passos Após Ver o Console

**Se apareceu "Email enviado com sucesso!":**
1. Verifique sua caixa de entrada
2. Verifique a pasta de spam
3. Verifique o Email History no EmailJS
4. Aguarde alguns minutos (pode demorar)

**Se apareceu erro:**
1. Anote o código do erro (ex: 400, 429)
2. Anote a mensagem do erro
3. Siga as soluções acima baseado no tipo de erro
4. Ou me envie as informações para ajudar
