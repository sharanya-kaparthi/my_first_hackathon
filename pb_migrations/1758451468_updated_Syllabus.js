/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_4148990429")

  // update collection data
  unmarshal({
    "listRule": "",
    "name": "study_plans"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_4148990429")

  // update collection data
  unmarshal({
    "listRule": "owner = @request.auth.id",
    "name": "Syllabus"
  }, collection)

  return app.save(collection)
})
