import { useState } from "react";

const AddTask = ({taskList, setTaskList }) => {
  const [addModal, setAddModal] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleInput = e => {
    const { name, value } = e.target;
    if(name === "projectName") {
        setProjectName(value);
        setErrorMessage("");
    }
    if(name === "projectName" && value === "") {
        setErrorMessage("Project Name is required");
    }
    if(name === "taskDescription") setTaskDescription(value);
  }
  const handleAdd = e => {
    e.preventDefault();
    if(!projectName){
      setErrorMessage("Project Name is required");  
    } else {
    let timestamp = new Date();
    let tempList = taskList;
    tempList.push({
        projectName,
        taskDescription,
        timestamp: timestamp,
        duration: 0
    })
    localStorage.setItem("taskList", JSON.stringify(tempList));
    window.location.reload();
    setAddModal(false); // Close the modal after adding the task
    setProjectName(""); 
    setTaskDescription("");
    }
};

  return (
    <>
      <button
        className="bg-blue-500 text-white uppercase text-sm font-semibold py-1 mx-1.5 pl-2 pr-2.5 rounded hover:opacity-70"
        type="button"
        onClick={() => setAddModal(true)}
      >
        + New
      </button>

      {addModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-[100]">
          <div className="w-full max-w-lg bg-white rounded-lg shadow-lg relative">
            
            {/* Header */}
            <div className="flex flex-row justify-between p-5 border-b border-slate-200 rounded-t">
              <h3 className="text-2xl font-semibold">Add New Task</h3>
              <button
                className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                onClick={() => setAddModal(false)}
              >
                ×
              </button>
            </div>

            {/* Form */}
            <form className="px-6 pt-6 pb-4">
              <div>
                <label
                  className="uppercase text-gray-700 text-xs font-semibold mb-2 block"
                  htmlFor="project-name"
                >
                  Project Name
                </label>
                <input
                  className="w-full bg-gray-100 text-gray-700 border border-gray-300 rounded py-3 px-4  leading-tight focus:outline-none focus:bg-white"
                  id="project-name"
                  name="projectName"
                  type="text"
                  placeholder="Project Name"
                  value={projectName}
                  onChange={handleInput}
                  required
                />
                <p className="text-red-500 text-center mt-2 mb-5">{errorMessage}</p>
              </div>
              <div>
                <label
                  className="uppercase text-gray-700 text-xs font-semibold mb-2 block"
                  htmlFor="task-description"
                >
                  Task Description
                </label>
                <textarea
                  className="w-full bg-gray-100 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-5 leading-tight focus:outline-none focus:bg-white"
                  id="task-description"
                  name="taskDescription"
                  rows="5"
                  placeholder="Task Description"
                  value={taskDescription}
                    onChange={handleInput}
                ></textarea>
              </div>
            </form>

            {/* Footer */}
            <div className="flex justify-end p-6 border-t border-slate-200 rounded-b">
              <button
                className="bg-blue-500 text-white font-semibold uppercase text-sm px-6 py-3 rounded hover:opacity-70"
                onClick={handleAdd}
              >
                Add Task
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default AddTask;
