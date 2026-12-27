# Experiment 8: MongoDB CRUD Operations Using mongosh

This script inserts five sample students into `studentDB.students`, finds
students older than 20, updates one student's age with `$set`, deletes one
student, and displays the remaining experiment records.

Complete Experiment 7 first and ensure MongoDB is running. Run this script once
from this folder:

```sh
mongosh "mongodb://127.0.0.1:27017" --file crud.mongodb.js
```

For Atlas, use the same `mongosh` connection options from Experiment 7 and
replace the local URI with your Atlas cluster URI. Keep database credentials
out of this folder and Git.

The script uses `ECE801` through `ECE805` as sample roll numbers. If any of
these already exist in `studentDB.students`, it stops before inserting; inspect
the matching records before deciding how to proceed. The script is intended to
be run once so its final output shows four remaining experiment records.
