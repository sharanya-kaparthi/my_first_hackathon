/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_4148990429")

  // update collection data
  unmarshal({
    "name": "syllabus"
  }, collection)

  // remove field
  collection.fields.removeById("text3713686397")

  // remove field
  collection.fields.removeById("text2063623452")

  // add field
  collection.fields.addAt(5, new Field({
    "hidden": false,
    "id": "json4184524817",
    "maxSize": 0,
    "name": "aiGeneratedPlan",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "json"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_4148990429")

  // update collection data
  unmarshal({
    "name": "study_plans"
  }, collection)

  // add field
  collection.fields.addAt(5, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text3713686397",
    "max": 0,
    "min": 0,
    "name": "plan",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(6, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "text2063623452",
    "max": 0,
    "min": 0,
    "name": "status",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // remove field
  collection.fields.removeById("json4184524817")

  return app.save(collection)
})
