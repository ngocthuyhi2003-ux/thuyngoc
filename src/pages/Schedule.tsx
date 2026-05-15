import { useState } from 'react';
import { useStore } from '../store/useStore';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Modal } from '../components/ui/modal';
import { TaskForm } from '../components/TaskForm';
import { Plus, CheckCircle2, Circle, Clock } from 'lucide-react';

export default function Schedule() {
  const { tasks, updateTask } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Group tasks by status
  const todoTasks = tasks.filter(t => t.status !== 'done').sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  const doneTasks = tasks.filter(t => t.status === 'done').sort((a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime());

  const toggleTaskStatus = (id: string, currentStatus: string) => {
    updateTask(id, { status: currentStatus === 'done' ? 'todo' : 'done' });
  };

  const getPriorityColor = (priority: string) => {
    if (priority === 'high') return 'text-rose-500 bg-rose-50';
    if (priority === 'medium') return 'text-amber-500 bg-amber-50';
    return 'text-blue-500 bg-blue-50';
  };

  const getPriorityText = (priority: string) => {
    if (priority === 'high') return 'Cao';
    if (priority === 'medium') return 'Trung bình';
    return 'Thấp';
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">Lịch trình & Công việc</h1>
        <Button 
          className="w-full sm:w-auto flex items-center gap-2"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus className="w-4 h-4" />
          Thêm công việc
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Chưa hoàn thành */}
        <Card className="shadow-sm">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-500" />
              Cần thực hiện
            </h2>
            <span className="text-xs font-medium bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
              {todoTasks.length} việc
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {todoTasks.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-sm">
                Bạn không có công việc nào đang chờ.
              </div>
            ) : (
              todoTasks.map(task => (
                <div key={task.id} className="p-4 flex gap-3 hover:bg-slate-50 transition-colors bg-white">
                  <button onClick={() => toggleTaskStatus(task.id, task.status)} className="mt-0.5 text-slate-300 hover:text-blue-500 transition-colors">
                    <Circle className="w-5 h-5" />
                  </button>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-800">{task.title}</p>
                    {task.description && <p className="text-xs text-slate-500 mt-1 line-clamp-2">{task.description}</p>}
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                        {new Date(task.dueDate).toLocaleDateString('vi-VN')}
                      </span>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${getPriorityColor(task.priority)}`}>
                        {getPriorityText(task.priority)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Đã hoàn thành */}
        <Card className="shadow-sm">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Đã hoàn thành
            </h2>
            <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded-full">
              {doneTasks.length} việc
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {doneTasks.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-sm">
                Chưa có công việc nào hoàn thành.
              </div>
            ) : (
              doneTasks.map(task => (
                <div key={task.id} className="p-4 flex gap-3 bg-slate-50/50">
                  <button onClick={() => toggleTaskStatus(task.id, task.status)} className="mt-0.5 text-emerald-500 hover:text-emerald-600 transition-colors">
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                  <div className="flex-1 opacity-60">
                    <p className="text-sm font-medium text-slate-800 line-through">{task.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-medium text-slate-500">
                        {new Date(task.dueDate).toLocaleDateString('vi-VN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Thêm công việc/lịch hẹn"
      >
        <TaskForm onSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  )
}
