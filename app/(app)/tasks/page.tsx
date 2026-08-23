import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { NewTaskDialog, TasksBoard } from "@/components/tasks/tasks-board";

export const metadata: Metadata = {
  title: "Tasks — BizFlow",
};

export default function TasksPage() {
  return (
    <>
      <PageHeader
        title="Tasks"
        description="Track team work across the board — from to-do to done."
        actions={<NewTaskDialog />}
      />
      <TasksBoard />
    </>
  );
}
