export function validateId(req, res, next){
  const ID = Number(req.params.id);

  if (!Number.isInteger(ID) || ID <= 0) {
    return res.status(400).json({message:'Invalid task id. Must be a positive integer.',});
  }

  req.taskId = ID;
  next();
}