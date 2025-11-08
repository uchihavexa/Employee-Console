// 👥 بيانات الموظفين
const employees = [
  {
    id: 1,
    name: "Ahmed",
    department: "Sales",
    salary: 8500,
    experience: 5,
    performance: 4.7,
    isActive: true,
  },
  {
    id: 2,
    name: "Sara",
    department: "Marketing",
    salary: 9200,
    experience: 3,
    performance: 4.1,
    isActive: false,
  },
  {
    id: 3,
    name: "Omar",
    department: "IT",
    salary: 12500,
    experience: 6,
    performance: 4.8,
    isActive: true,
  },
  {
    id: 4,
    name: "Laila",
    department: "Sales",
    salary: 7400,
    experience: 2,
    performance: 3.9,
    isActive: true,
  },
  {
    id: 5,
    name: "Mostafa",
    department: "IT",
    salary: 10800,
    experience: 2,
    performance: 4.9,
    isActive: true,
  },
  {
    id: 6,
    name: "Heba",
    department: "HR",
    salary: 6900,
    experience: 4,
    performance: 4.3,
    isActive: false,
  },
  {
    id: 7,
    name: "Khaled",
    department: "Marketing",
    salary: 10200,
    experience: 7,
    performance: 4.6,
    isActive: true,
  },
  {
    id: 8,
    name: "Mona",
    department: "HR",
    salary: 8000,
    experience: 5,
    performance: 4.5,
    isActive: true,
  },
];

// أداة طباعة موحّدة
function printSection(title, rows) {
  console.log(`\n🔷 ${title}`);
  (Array.isArray(rows) ? rows : [rows]).forEach((r) => {
    if (typeof r === "object") {
      console.log(
        `✅ ${r.name} — ${r.department} — ${r.salary} EGP — ⭐ ${r.performance}`
      );
    } else {
      console.log(r);
    }
  });
}

// 1) الموظفون النشِطون فقط
const activeEmployees = employees.filter((e) => e.isActive);

// 2) من النشِطين: أداء ≥ 4.5
const topActive = activeEmployees.filter((e) => e.performance >= 4.5);
printSection("الموظفون النشِطون ذوو الأداء العالي (≥ 4.5):", topActive);

// 3) متوسط الرواتب لهؤلاء (reduce)
const avgSalary =
  topActive.reduce((sum, e) => sum + e.salary, 0) / (topActive.length || 1);
printSection("متوسط الرواتب لهؤلاء:", [`💰 ${avgSalary.toFixed(0)} EGP`]);

// 4) عرض الاسم + القسم + الراتب بعد زيادة 10% (map)
const withRaise = topActive.map((e) => ({
  name: e.name,
  department: e.department,
  salary: Math.round(e.salary * 1.1), // زيادة 10%
  performance: e.performance,
}));
printSection("بعد زيادة 10% على الرواتب:", withRaise);

// 5) إيجاد الموظف الأعلى أداءً (find + max)
const maxPerf = Math.max(...employees.map((e) => e.performance));
const bestEmployee = employees.find((e) => e.performance === maxPerf);
printSection("أعلى أداء في الشركة:", bestEmployee);

// (اختياري) لو عايز قائمة الأسماء فقط لهؤلاء:
const namesOnly = topActive.map((e) => e.name);
printSection("الأسماء فقط (نشِطون وأداء ≥ 4.5):", namesOnly);
