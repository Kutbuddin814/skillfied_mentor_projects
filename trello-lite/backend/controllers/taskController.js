const Task = require("../models/Task");
const sendEmail = require("../utils/sendEmail");

const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);

    // Build human-crafted engineering transactional email template
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>System Notification: Task Deployment</title>
        <style>
          body { margin: 0; padding: 0; background-color: #0a0c10; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; color: #f0f6fc; }
          .email-container { max-width: 580px; margin: 40px auto; background-color: #11141a; border: 1px solid #21262d; border-radius: 8px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.4); }
          .email-header { padding: 24px 32px; border-bottom: 1px solid #21262d; background-color: #161b22; }
          .system-badge { font-family: 'SFMono-Regular', Consolas, monospace; font-size: 11px; color: #58a6ff; letter-spacing: 0.15em; font-weight: bold; }
          .email-body { padding: 32px; }
          .headline { font-size: 20px; font-weight: 700; color: #f0f6fc; margin: 0 0 12px 0; letter-spacing: -0.02em; }
          .description { font-size: 14px; line-height: 1.6; color: #8b949e; margin: 0 0 24px 0; }
          .manifest-card { background-color: #0a0c10; border: 1px solid #30363d; border-left: 3px solid #f0883e; border-radius: 6px; padding: 20px; margin-bottom: 24px; }
          .manifest-title { font-size: 15px; font-weight: 600; color: #f0f6fc; margin: 0 0 6px 0; }
          .manifest-meta { font-family: 'SFMono-Regular', Consolas, monospace; font-size: 12px; color: #8b949e; margin: 0; }
          .action-btn { display: inline-block; background-color: #f0f6fc; color: #0a0c10; text-decoration: none; font-size: 13px; font-weight: 600; padding: 12px 24px; border-radius: 6px; margin-top: 8px; }
          .email-footer { padding: 24px 32px; border-top: 1px solid #21262d; background-color: #0a0c10; text-align: center; }
          .footer-text { font-family: 'SFMono-Regular', Consolas, monospace; font-size: 11px; color: #8b949e; margin: 0; }
        </style>
      </head>
      <body>
        <div class="email-container">
          <div class="email-header">
            <div class="system-badge">SYSTEM // CORE NOTIFICATION</div>
          </div>
          <div class="email-body">
            <h1 class="headline">New Workspace Task Provisioned</h1>
            <p class="description">An operator has initialized a new specification criteria requirements manifest within your active system infrastructure pipeline.</p>
            
            <div class="manifest-card">
              <h3 class="manifest-title">${task.title}</h3>
              <p class="manifest-meta">ID: ${task._id.toString().substring(0, 8)}... | STATUS: PENDING</p>
            </div>

            <a href="http://localhost:5173/board/${task.projectId}" class="action-btn">Access Kanban Canvas →</a>
          </div>
          <div class="email-footer">
            <p class="footer-text">Automated Pipeline Telemetry • Do Not Reply Directly</p>
          </div>
        </div>
      </body>
      </html>
    `;

    try {
      // Pass the HTML layout string cleanly down into your email utility
      await sendEmail(
        "oibre38@gmail.com",
        `[System Alert] Task Created: ${task.title}`,
        `Task "${task.title}" was created`, // Fallback text representation
        emailHtml
      );
      console.log("Telemetry email routed successfully.");
    } catch (emailError) {
      console.error("EMAIL DISPATCH EXCEPTION:", emailError);
    }

    global.io.emit("taskUpdated");
    res.status(201).json(task);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ projectId: req.params.projectId });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTaskStatus = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    task.status = req.body.status;
    await task.save();

    global.io.emit("taskUpdated");
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    global.io.emit("taskUpdated");
    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTaskStatus,
  deleteTask,
  updateTask,
};