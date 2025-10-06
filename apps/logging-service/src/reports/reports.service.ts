import { Injectable } from "@nestjs/common";
import puppeteer from "puppeteer";
import { MongoDBConnection } from "../../../shared/src/database/mongodb.connection";
import { DateRangeDto } from "../../../shared/src/dto/base.dto";

@Injectable()
export class ReportsService {
  constructor(private readonly mongoConnection: MongoDBConnection) {}

  async generatePDFReport(dateRange: DateRangeDto) {
    try {
      const db = this.mongoConnection.getDatabase();
      const collection = db.collection("logs");

      const filter: any = {};
      if (dateRange.startDate || dateRange.endDate) {
        filter.timestamp = {};
        if (dateRange.startDate) {
          filter.timestamp.$gte = dateRange.startDate;
        }
        if (dateRange.endDate) {
          filter.timestamp.$lte = dateRange.endDate;
        }
      }

      const logs = await collection.find(filter).toArray();

      const browser = await puppeteer.launch();
      const page = await browser.newPage();

      const html = this.generateReportHTML(logs);
      await page.setContent(html);

      const pdf = await page.pdf({
        format: "A4",
        printBackground: true,
      });

      await browser.close();

      return {
        success: true,
        pdf: pdf.toString("base64"),
        message: "PDF report generated successfully",
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  private generateReportHTML(logs: any[]): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Data Hub Report</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; margin-bottom: 30px; }
          .chart { margin: 20px 0; }
          table { width: 100%; border-collapse: collapse; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Data Hub Activity Report</h1>
          <p>Generated on: ${new Date().toLocaleString()}</p>
        </div>
        
        <div class="chart">
          <h2>Summary Statistics</h2>
          <p>Total Logs: ${logs.length}</p>
          <p>Date Range: ${
            logs.length > 0
              ? new Date(logs[0].timestamp).toLocaleDateString()
              : "N/A"
          } - ${
      logs.length > 0
        ? new Date(logs[logs.length - 1].timestamp).toLocaleDateString()
        : "N/A"
    }</p>
        </div>

        <div class="chart">
          <h2>Recent Activity</h2>
          <table>
            <tr>
              <th>Timestamp</th>
              <th>Type</th>
              <th>Message</th>
            </tr>
            ${logs
              .slice(0, 50)
              .map(
                (log) => `
              <tr>
                <td>${new Date(log.timestamp).toLocaleString()}</td>
                <td>${log.type || "N/A"}</td>
                <td>${log.message || "N/A"}</td>
              </tr>
            `
              )
              .join("")}
          </table>
        </div>
      </body>
      </html>
    `;
  }
}
