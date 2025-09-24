/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_1818616114")

  // update collection data
  unmarshal({
    "createRule": " @request.auth.role = \"admin\" || user = @request.auth.id",
    "deleteRule": " @request.auth.role = \"admin\" || user = @request.auth.id",
    "listRule": "user = @request.auth.id",
    "updateRule": " @request.auth.role = \"admin\" || user = @request.auth.id",
    "viewRule": "user = @request.auth.id"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_1818616114")

  // update collection data
  unmarshal({
    "createRule": null,
    "deleteRule": null,
    "listRule": null,
    "updateRule": null,
    "viewRule": null
  }, collection)

  return app.save(collection)
})
