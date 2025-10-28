const XLSX = require('xlsx');

const exportToExcel = (project) => {
  // Create workbook
  const wb = XLSX.utils.book_new();

  // Project Overview Sheet
  const overviewData = [
    ['Project Overview'],
    ['Name', project.name],
    ['Location', project.location],
    ['Type', project.type],
    ['Area', project.area],
    ['Certification', project.certType],
    ['Target Rating', project.targetRating],
    ['Progress', `${project.progress}%`],
    ['Status', project.status],
    ['Start Date', project.startDate.toLocaleDateString()]
  ];

  const overviewWS = XLSX.utils.aoa_to_sheet(overviewData);
  XLSX.utils.book_append_sheet(wb, overviewWS, 'Project Overview');

  // Credits Sheet
  const creditsData = [['Category', 'Credit', 'Points', 'Status', 'Notes']];
  
  project.credits.forEach((categoryCredits, categoryId) => {
    categoryCredits.forEach(credit => {
      creditsData.push([
        categoryId,
        credit.creditId,
        credit.points,
        credit.status,
        credit.notes || ''
      ]);
    });
  });

  const creditsWS = XLSX.utils.aoa_to_sheet(creditsData);
  XLSX.utils.book_append_sheet(wb, creditsWS, 'Credits');

  // Timeline Sheet
  if (project.timeline && project.timeline.phases) {
    const timelineData = [['Phase', 'Start Date', 'End Date', 'Completion %', 'Dependencies']];
    
    project.timeline.phases.forEach(phase => {
      timelineData.push([
        phase.name,
        phase.startDate.toLocaleDateString(),
        phase.endDate.toLocaleDateString(),
        `${phase.completion}%`,
        phase.dependencies.join(', ')
      ]);
    });

    const timelineWS = XLSX.utils.aoa_to_sheet(timelineData);
    XLSX.utils.book_append_sheet(wb, timelineWS, 'Timeline');
  }

  // Cost Sheet
  if (project.totalCost) {
    const costData = [
      ['Cost Overview'],
      ['Category', 'Amount'],
      ['Estimated Total', project.totalCost.estimated],
      ['Actual Total', project.totalCost.actual],
      ['', ''],
      ['Breakdown'],
      ['Certification', project.totalCost.breakdown.certification],
      ['Construction', project.totalCost.breakdown.construction],
      ['Materials', project.totalCost.breakdown.materials],
      ['Labor', project.totalCost.breakdown.labor],
      ['Other', project.totalCost.breakdown.other]
    ];

    const costWS = XLSX.utils.aoa_to_sheet(costData);
    XLSX.utils.book_append_sheet(wb, costWS, 'Cost Analysis');
  }

  // Generate buffer
  const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
  
  return buf;
};

module.exports = {
  exportToExcel
};