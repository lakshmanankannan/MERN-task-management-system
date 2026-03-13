const Task = require("../models/Task");

exports.createTask = async(req,res) =>    {
    const task = await Task.create({
        ...req.body,
        user: req.user.id
    });
    res.json(task);
};

exports.getTasks = async(req,res) => {
    if (req.user.role === 'admin') {
        const tasks = await Task.find().populate('user','name email');
        return res.json(tasks);
    }
    const tasks = await Task.find({user: req.user.id});
    res.json(tasks);
};

exports.updateTask = async(req, res) => {
let task = await Task.findById(req.params.id);
if(!task) return res.status(404).json({message:'Not Found'});

if(req.user.role !== 'admin' && task.user.toString() !== req.user.id)
    return res.status(403).json({message:'Unauthorized'});

task = await Task.findByIdAndUpdate(req.params.id, req.body, {new:true});
res.json(task);
};

exports.deleteTask = async (req, res) => {
  let task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Not found" });

  if (req.user.role !== "admin" && task.user.toString() !== req.user.id)
    return res.status(403).json({ message: "Unauthorized" });

  await task.deleteOne();
  res.json({ message: "Deleted" });
};
