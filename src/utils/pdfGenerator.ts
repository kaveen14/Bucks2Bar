import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export const generatePDF = async (element: HTMLElement, periodType: string) => {
  try {
    // Create a canvas from the HTML element
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    })

    // Calculate PDF dimensions
    const imgWidth = 210 // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    const pdf = new jsPDF('p', 'mm', 'a4')

    let heightLeft = imgHeight
    let position = 0

    // Add image to PDF (handle multiple pages if needed)
    const imgData = canvas.toDataURL('image/png')

    while (heightLeft > 0) {
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pdf.internal.pageSize.getHeight()

      if (heightLeft > 0) {
        pdf.addPage()
        position = heightLeft - imgHeight
      }
    }

    // Generate filename with timestamp
    const now = new Date()
    const timestamp = now.toISOString().split('T')[0]
    const filename = `Bucks2Bar_${periodType}_Report_${timestamp}.pdf`

    // Download the PDF
    pdf.save(filename)
  } catch (error) {
    console.error('Error generating PDF:', error)
    throw error
  }
}
