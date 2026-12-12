
  # Charlie MarketPlace Builder

  This is a code bundle for Charlie MarketPlace Builder. The original project is available at https://www.figma.com/design/5PAWEGg4AhnZSYUHjV4UV7/Charlie-MarketPlace-Builder.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## Configuración de Supabase

  El proyecto está configurado con las siguientes credenciales de Supabase:

  - **Project ID:** `nqjakgvxixovohzbxitn`
  - **Public Anon Key:** Configurada en `src/utils/supabase/info.ts`
  - **Service Role Key:** Configurada en variables de entorno (ver abajo)

  ### Variables de Entorno para Edge Functions

  Las Edge Functions de Supabase requieren las siguientes variables de entorno:

  ```env
  SUPABASE_URL=https://nqjakgvxixovohzbxitn.supabase.co
  SUPABASE_SERVICE_ROLE_KEY=<SUPABASE_SERVICE_ROLE_KEY>
  ```

  **Dónde configurar estas variables:**

  1. **Supabase Dashboard** (para Edge Functions):
     - Ve a: Supabase Dashboard → Edge Functions → Secrets
     - Agrega `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY`

  2. **Vercel** (si despliegas en Vercel):
     - Ve a: Project Settings → Environment Variables
     - Agrega las variables para Production, Preview y Development

  3. **Desarrollo local** (opcional):
     - Crea un archivo `.env` en la raíz del proyecto
     - ⚠️ Asegúrate de que `.env` esté en `.gitignore` (ya está incluido)
  