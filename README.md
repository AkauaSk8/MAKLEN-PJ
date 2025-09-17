# Maklen Chat Bot I.A – PRO v4

## Rodar local
1. Copie `.env.local.example` → `.env.local` e cole sua chave do AI Studio:
   ```
   GOOGLE_API_KEY=COLE_SUA_CHAVE_AQUI
   NEXT_PUBLIC_ADMIN_PASS=maklenadmin
   GEMINI_MODEL=gemini-1.5-flash
   ```
2. `npm install`
3. `npm run dev`
4. Abra `/api/health` → precisa retornar `"GOOGLE_API_KEY":"present"`

## Deploy (Vercel)
1. Project → Settings → Environment Variables
   - `GOOGLE_API_KEY` = sua chave do AI Studio (Gemini)
   - (opcional) `GEMINI_MODEL = gemini-1.5-flash`
2. Redeploy
3. Teste `/api/health`

## Observações
- API: Edge Runtime, timeout de 25s, mensagens de erro claras.
- UI: mantém layout clean, Enter envia, Shift+Enter quebra linha, retry leve automático.
- Problemas comuns: chave ausente (health mostra `missing`), quota/429, timeout.
