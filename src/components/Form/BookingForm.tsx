/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useState } from "react";
import type { BookingRequestPayload } from "@/types/domain";
import { courses } from "@/data/courses";
import { coaches } from "@/data/coaches";

type BookingStatus = "idle" | "submitting" | "success" | "error";

export function BookingForm() {
  const [form, setForm] = useState<BookingRequestPayload>({
    name: "",
    phone: "",
    wechat: "",
    preferredCourse: "",
    preferredCoach: "",
    city: "",
    address: "",
    timeSlot: "",
    extraNotes: "",
    source: "官网表单",
  });
  const [status, setStatus] = useState<BookingStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    field: keyof BookingRequestPayload,
    value: string,
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    if (!form.name || !form.phone || !form.city) {
      setStatus("error");
      setErrorMessage("请填写姓名、手机号和上门城市这些必填信息。");
      return;
    }

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("提交失败");
      }

      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage("提交通道暂时异常，请稍后重试或通过微信/电话联系。");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 text-sm"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1">
          <span className="text-xs font-medium text-zinc-700">
            姓名<span className="text-red-500">*</span>
          </span>
          <input
            className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-[#f0471d] focus:ring-1 focus:ring-[#f0471d]"
            placeholder="例如：张先生 / 李女士"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            required
          />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-medium text-zinc-700">
            手机号<span className="text-red-500">*</span>
          </span>
          <input
            className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-[#f0471d] focus:ring-1 focus:ring-[#f0471d]"
            placeholder="用于预约确认与课程提醒"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            required
          />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1">
          <span className="text-xs font-medium text-zinc-700">
            微信号（选填）
          </span>
          <input
            className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-[#f0471d] focus:ring-1 focus:ring-[#f0471d]"
            placeholder="用于后续沟通与确认"
            value={form.wechat ?? ""}
            onChange={(e) => handleChange("wechat", e.target.value)}
          />
        </label>
        <label className="space-y-1">
          <span className="text-xs font-medium text-zinc-700">
            上门城市<span className="text-red-500">*</span>
          </span>
          <input
            className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-[#f0471d] focus:ring-1 focus:ring-[#f0471d]"
            placeholder="例如：上海市 / 北京市"
            value={form.city}
            onChange={(e) => handleChange("city", e.target.value)}
            required
          />
        </label>
      </div>
      <label className="space-y-1">
        <span className="text-xs font-medium text-zinc-700">
          详细地址（选填）
        </span>
        <input
          className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-[#f0471d] focus:ring-1 focus:ring-[#f0471d]"
          placeholder="例如：某小区 + 楼栋，不需要填写门牌号"
          value={form.address ?? ""}
          onChange={(e) => handleChange("address", e.target.value)}
        />
      </label>
      <label className="space-y-1">
        <span className="text-xs font-medium text-zinc-700">
          意向课程 / 目标
        </span>
        <select
          className="mt-1 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#f0471d] focus:ring-1 focus:ring-[#f0471d]"
          value={form.preferredCourse ?? ""}
          onChange={(e) => handleChange("preferredCourse", e.target.value)}
        >
          <option value="">暂时不确定，需顾问推荐</option>
          {courses.map((course) => (
            <option key={course.id} value={course.title}>
              {course.title}
            </option>
          ))}
        </select>
      </label>
      <label className="space-y-1">
        <span className="text-xs font-medium text-zinc-700">
          意向教练（选填）
        </span>
        <select
          className="mt-1 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#f0471d] focus:ring-1 focus:ring-[#f0471d]"
          value={form.preferredCoach ?? ""}
          onChange={(e) => handleChange("preferredCoach", e.target.value)}
        >
          <option value="">暂时不限教练</option>
          {coaches.map((coach) => (
            <option key={coach.id} value={coach.name}>
              {coach.name}
            </option>
          ))}
        </select>
      </label>
      <label className="space-y-1">
        <span className="text-xs font-medium text-zinc-700">
          方便上课的时间段（选填）
        </span>
        <input
          className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-[#f0471d] focus:ring-1 focus:ring-[#f0471d]"
          placeholder="例如：工作日晚上 / 周末上午"
          value={form.timeSlot ?? ""}
          onChange={(e) => handleChange("timeSlot", e.target.value)}
        />
      </label>
      <label className="space-y-1">
        <span className="text-xs font-medium text-zinc-700">
          其他补充说明（选填）
        </span>
        <textarea
          className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-[#f0471d] focus:ring-1 focus:ring-[#f0471d]"
          rows={3}
          placeholder="例如：是否有运动禁忌、期望开课时间、是否有固定停车位等"
          value={form.extraNotes ?? ""}
          onChange={(e) => handleChange("extraNotes", e.target.value)}
        />
      </label>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-full bg-[#f0471d] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#d43f19] md:w-auto disabled:opacity-70"
      >
        {status === "submitting" ? "提交中..." : "提交预约意向"}
      </button>
      {status === "success" && (
        <p className="text-xs text-[#a53012]">
          提交成功，我们会在工作时间内通过短信或微信联系你，请保持电话畅通。
        </p>
      )}
      {status === "error" && errorMessage && (
        <p className="text-xs text-red-600">{errorMessage}</p>
      )}
      <p className="text-xs text-zinc-500">
        提交信息仅用于安排课程与联系，不会泄露给无关第三方。
      </p>
    </form>
  );
}

