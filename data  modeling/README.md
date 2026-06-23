# Data Modeling — Notes

This folder contains the data models used in the project. The files are organized by domain.

Folder layout
- package.json
- modeles/
  - ecommerce/
    - category.model.js
    - order.model.js
    - product.model.js
    - user.model.js
  - hospitalmanagment/
    - doctor.model.js
    - hospital.model.js
    - medicalrecord.model.js
    - patient.model.js
  - todos/
    - subtodo.model.js
    - todo.model.js
    - user.model.js

Notes (based on filenames)
- Each `*.model.js` file is expected to define and export a data model (typical pattern: schema + model export).
- ecommerce
  - user.model.js: user account data for shoppers.
  - product.model.js: product details; likely references category.
  - category.model.js: product grouping / taxonomy.
  - order.model.js: order records; likely references user and product(s).
- hospitalmanagment
  - patient.model.js: patient profile and identifiers.
  - doctor.model.js: clinician profile and specialties.
  - hospital.model.js: facility information.
  - medicalrecord.model.js: visits/records; likely references patient and doctor.
- todos
  - user.model.js: owner of todos.
  - todo.model.js: main todo item; likely references user and may have metadata (status, due date).
  - subtodo.model.js: child tasks or checklist items for a todo.

Conventions and assumptions
- Models likely follow a common pattern (schema + export). Expect references between models (ObjectId/foreign keys).
- Timestamps, indexes, and validation are typical responsibilities in these files.
- Use consistent naming (singular model name, plural collection) and keep relations explicit.

Quick checklist when working with these models
- Verify each model exports the model (e.g., module.exports = mongoose.model('Name', schema) or export default).
- Confirm referenced models exist and names match (avoid circular import issues).
- Add indexes and validation where needed for queries and data integrity.
- Ensure package.json includes required dependencies (e.g., mongoose) before using models.

No sensitive information is present in filenames. Review individual model files for implementation details and fields.