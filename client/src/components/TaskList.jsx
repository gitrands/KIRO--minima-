import React, { useEffect, useState } from "react";
import axios from "axios";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import TaskDetailsModal from "./TaskDetailsModal";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [active, setActive] = useState(null);

  async function fetch() {
    const res = await axios.get("/api/tasks");
    setTasks(res.data);
  }
  useEffect(() => {
    fetch();
  }, []);

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const reordered = Array.from(tasks);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);
    setTasks(reordered);
    // Optionally persist a 'order' field for each task via API
  };

  const toggleDone = async (task) => {
    await axios.put(`/api/tasks/${task._id}`, {
      status: task.status === "done" ? "todo" : "done",
    });
    fetch();
  };

  const remove = async (task) => {
    if (!confirm("Delete task?")) return;
    await axios.delete(`/api/tasks/${task._id}`);
    fetch();
  };

  return (
    <div>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="tasks">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="space-y-3"
            >
              {tasks.map((t, idx) => (
                <Draggable key={t._id} index={idx} draggableId={t._id}>
                  {(prov) => (
                    <div
                      ref={prov.innerRef}
                      {...prov.draggableProps}
                      {...prov.dragHandleProps}
                      className="p-3 rounded-md border dark:border-gray-700 bg-white dark:bg-gray-800 flex justify-between items-center"
                    >
                      <div
                        onClick={() => setActive(t)}
                        className="cursor-pointer flex-1"
                      >
                        <div
                          className={`font-medium ${
                            t.status === "done"
                              ? "line-through text-gray-400"
                              : ""
                          }`}
                        >
                          {t.title}
                        </div>
                        <div className="text-sm text-gray-500">{t.notes}</div>
                        <div className="text-xs text-gray-400">
                          {t.priority} •{" "}
                          {t.estimateMinutes ? `${t.estimateMinutes}m` : ""}{" "}
                          {t.tags?.join(" #") ? `• #${t.tags.join(" #")}` : ""}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-3">
                        <button
                          onClick={() => toggleDone(t)}
                          className="px-2 py-1 rounded-md"
                        >
                          {t.status === "done" ? "Undo" : "Done"}
                        </button>
                        <button
                          onClick={() => remove(t)}
                          className="px-2 py-1 rounded-md"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {active && (
        <TaskDetailsModal
          task={active}
          onClose={() => {
            setActive(null);
            fetch();
          }}
        />
      )}
    </div>
  );
}
