/// <reference path="../pb_data/types.d.ts" />
// Restringe listagem e visualização de resultados de exames a médicos, clínicas e admins autenticados.

migrate(
  (app) => {
    const col = app.findCollectionByNameOrId('lab_results')
    const rule =
      "@request.auth.id != '' && (@request.auth.role = 'doctor' || @request.auth.role = 'clinic' || @request.auth.role = 'admin')"
    col.listRule = rule
    col.viewRule = rule
    app.save(col)
  },
  (app) => {
    // Rollback intencionalmente sem reabrir a leitura pública: regras
    // anteriores abertas não devem ser restauradas automaticamente.
  },
)
