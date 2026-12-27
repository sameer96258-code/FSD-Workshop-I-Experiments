# Experiment 7: MongoDB Database and Collection Setup

This experiment creates the `studentDB` database and its `students` collection,
then inserts one sample ECE student document. The script can be rerun safely; it
does not add the same sample record more than once.

## Option A: Local MongoDB

Start the local MongoDB server, then run this command from this folder:

```sh
mongosh "mongodb://127.0.0.1:27017" --file setup.mongodb.js
```

## Option B: MongoDB Atlas

Create an Atlas project and cluster, add a database user, and allow only the
appropriate client IP address in the network access list. Run the command below,
replacing `<cluster-host>` and `<database-user>` with your Atlas values. MongoDB
Shell prompts for the password; do not put credentials in this file or commit
them to Git.

```sh
mongosh "mongodb+srv://<cluster-host>/" --username "<database-user>" --password --authenticationDatabase admin --file setup.mongodb.js
```

## Verify

The script prints the collection creation result and the stored student
document. You can also inspect the database interactively:

```javascript
show dbs
use studentDB
show collections
db.students.find()
```
