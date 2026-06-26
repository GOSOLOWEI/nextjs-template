import { tasks } from "./_components/data";
import { Tasks } from "./_components/tasks";

export default function Page() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-3xl tracking-tight">欢迎回来！</h2>
        <p className="text-muted-foreground">以下是您本月待完成的任务列表！</p>
      </div>
      <Tasks data={tasks} />
    </div>
  );
}
