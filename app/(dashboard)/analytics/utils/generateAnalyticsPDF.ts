import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// --------------------------------------------------
// Convert ArrayBuffer → Base64
// --------------------------------------------------

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = "";

  const bytes = new Uint8Array(buffer);

  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }

  return btoa(binary);
}

// --------------------------------------------------
// Register Noto Sans fonts
// --------------------------------------------------

async function registerFonts(doc: jsPDF): Promise<void> {
  // Regular
  const regularResponse = await fetch("/fonts/NotoSans-Regular.ttf");

  if (!regularResponse.ok) {
    throw new Error("Failed to load NotoSans-Regular.ttf");
  }

  const regularBuffer = await regularResponse.arrayBuffer();

  const regularBase64 = arrayBufferToBase64(regularBuffer);

  doc.addFileToVFS("NotoSans-Regular.ttf", regularBase64);

  doc.addFont("NotoSans-Regular.ttf", "NotoSans", "normal");

  // Bold
  const boldResponse = await fetch("/fonts/NotoSans-Bold.ttf");

  if (!boldResponse.ok) {
    throw new Error("Failed to load NotoSans-Bold.ttf");
  }

  const boldBuffer = await boldResponse.arrayBuffer();

  const boldBase64 = arrayBufferToBase64(boldBuffer);

  doc.addFileToVFS("NotoSans-Bold.ttf", boldBase64);

  doc.addFont("NotoSans-Bold.ttf", "NotoSans", "bold");

  doc.setFont("NotoSans", "normal");
}

// --------------------------------------------------
// Generate Analytics PDF
// --------------------------------------------------

export async function generateAnalyticsPDF(analyticsData: any, aiData: any) {
  // -----------------------------------------
  // CREATE PDF
  // -----------------------------------------

  const doc = new jsPDF();

  // Register Unicode fonts before writing anything
  await registerFonts(doc);

  const analytics = analyticsData.analytics;

  const expenses = analyticsData.expenses || [];

  // -----------------------------------------
  // HEADER
  // -----------------------------------------

  doc.setFontSize(22);

  doc.setFont("NotoSans", "bold");

  doc.text("AI Financial Report", 20, 20);

  doc.setFontSize(10);

  doc.setFont("NotoSans", "normal");

  doc.text(`${analyticsData.startDate} → ${analyticsData.endDate}`, 20, 28);

  // -----------------------------------------
  // FINANCIAL OVERVIEW
  // -----------------------------------------

  doc.setFontSize(16);

  doc.setFont("NotoSans", "bold");

  doc.text("Financial Overview", 20, 45);

  doc.setFontSize(11);

  doc.setFont("NotoSans", "normal");

  const overviewData = [
    ["Financial Score", `${analytics.financialScore}/100`],

    ["Total Spent", `₹${analytics.totalSpent}`],

    ["Budget", `₹${analytics.budget}`],

    [
      "Budget Usage",
      `${analytics.budgetUsedPercentage ?? analytics.budgetUsed ?? 0}%`,
    ],

    ["Budget Left", `₹${analytics.budgetLeft}`],

    [
      "Highest Category",
      `${analytics.highestCategory?.category ?? "None"} - ₹${
        analytics.highestCategory?.amount ?? 0
      }`,
    ],
  ];

  autoTable(doc, {
    startY: 52,

    head: [["Metric", "Value"]],

    body: overviewData,

    theme: "grid",

    styles: {
      font: "NotoSans",
      fontSize: 10,
      cellPadding: 3,
    },

    headStyles: {
      font: "NotoSans",
      fontStyle: "bold",
    },
  });

  // -----------------------------------------
  // AI HERO INSIGHTS
  // -----------------------------------------

  let currentY = (doc as any).lastAutoTable.finalY + 15;

  doc.setFontSize(16);

  doc.setFont("NotoSans", "bold");

  doc.text("AI Insights", 20, currentY);

  currentY += 10;

  doc.setFontSize(10);

  doc.setFont("NotoSans", "normal");

  const hero = aiData?.heroCard;

  if (hero) {
    // -----------------------------------------
    // Spending Insight
    // -----------------------------------------

    doc.setFont("NotoSans", "bold");

    doc.text("Spending Insight", 20, currentY);

    currentY += 6;

    doc.setFont("NotoSans", "normal");

    const spendingText = doc.splitTextToSize(
      hero.spendingInsight || "No insight available.",
      170,
    );

    doc.text(spendingText, 20, currentY);

    currentY += spendingText.length * 5 + 8;

    // -----------------------------------------
    // Financial Health
    // -----------------------------------------

    doc.setFont("NotoSans", "bold");

    doc.text("Financial Health", 20, currentY);

    currentY += 6;

    doc.setFont("NotoSans", "normal");

    const healthText = doc.splitTextToSize(
      hero.financialHealthInsight || "No insight available.",
      170,
    );

    doc.text(healthText, 20, currentY);

    currentY += healthText.length * 5 + 10;
  }

  // -----------------------------------------
  // AI CONVERSATION
  // -----------------------------------------

  const conversation = aiData?.conversation || [];

  if (conversation.length > 0) {
    // Check if there is enough space
    if (currentY > 250) {
      doc.addPage();

      currentY = 20;
    }

    doc.setFontSize(16);

    doc.setFont("NotoSans", "bold");

    doc.text("AI Financial Analysis", 20, currentY);

    currentY += 8;

    conversation.forEach((item: any) => {
      // -----------------------------------------
      // Page break
      // -----------------------------------------

      if (currentY > 260) {
        doc.addPage();

        currentY = 20;
      }

      // -----------------------------------------
      // Title
      // -----------------------------------------

      doc.setFontSize(12);

      doc.setFont("NotoSans", "bold");

      doc.text(item.title || "AI Insight", 20, currentY);

      currentY += 6;

      // -----------------------------------------
      // Message
      // -----------------------------------------

      doc.setFontSize(10);

      doc.setFont("NotoSans", "normal");

      const message = doc.splitTextToSize(item.message || "", 170);

      doc.text(message, 20, currentY);

      currentY += message.length * 5 + 5;

      // -----------------------------------------
      // Highlights
      // -----------------------------------------

      if (item.highlights && item.highlights.length) {
        item.highlights.forEach((highlight: string) => {
          // Page break if necessary
          if (currentY > 270) {
            doc.addPage();

            currentY = 20;
          }

          const highlightText = doc.splitTextToSize(`• ${highlight}`, 165);

          doc.setFont("NotoSans", "normal");

          doc.text(highlightText, 25, currentY);

          currentY += highlightText.length * 5 + 2;
        });
      }

      // -----------------------------------------
      // Confidence
      // -----------------------------------------

      if (item.confidence) {
        currentY += 3;

        doc.setFont("NotoSans", "normal");

        doc.text(`AI Confidence: ${item.confidence}`, 25, currentY);

        currentY += 8;
      }
    });
  }

  // -----------------------------------------
  // TRANSACTION HISTORY
  // -----------------------------------------

  doc.addPage();

  doc.setFontSize(18);

  doc.setFont("NotoSans", "bold");

  doc.text("Transaction History", 20, 20);

  doc.setFontSize(10);

  doc.setFont("NotoSans", "normal");

  doc.text(`${expenses.length} transactions`, 20, 27);

  // -----------------------------------------
  // Transaction Rows
  // -----------------------------------------

  const transactionRows = expenses.map((expense: any) => [
    new Date(expense.date).toLocaleDateString("en-IN"),

    expense.name,

    expense.category,

    `₹${expense.amount}`,
  ]);

  // -----------------------------------------
  // Transaction Table
  // -----------------------------------------

  autoTable(doc, {
    startY: 35,

    head: [["Date", "Description", "Category", "Amount"]],

    body: transactionRows,

    theme: "striped",

    styles: {
      font: "NotoSans",
      fontSize: 9,
      cellPadding: 3,
    },

    headStyles: {
      font: "NotoSans",
      fontStyle: "bold",
    },

    columnStyles: {
      0: {
        cellWidth: 30,
      },

      1: {
        cellWidth: 65,
      },

      2: {
        cellWidth: 40,
      },

      3: {
        cellWidth: 35,
        halign: "right",
      },
    },
  });

  // -----------------------------------------
  // FOOTER
  // -----------------------------------------

  const pageCount = doc.getNumberOfPages();

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);

    doc.setFontSize(8);

    doc.setFont("NotoSans", "normal");

    doc.text(`AI Financial Report • Page ${i} of ${pageCount}`, 20, 290);
  }

  // -----------------------------------------
  // DOWNLOAD
  // -----------------------------------------

  const start = new Date(analyticsData.startDate).toLocaleDateString("en-IN");

  const end = new Date(analyticsData.endDate).toLocaleDateString("en-IN");

  doc.save(`financial-report-${start}-${end}.pdf`);
}
