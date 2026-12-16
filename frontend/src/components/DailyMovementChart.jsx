
import styles from "./DailyMovementChart.module.css";

function DailyMovementChart() {

  const chartData = [
    { time: "9 AM", value: 35 },
    { time: "10 AM", value: 65 },
    { time: "11 AM", value: 90 },
    { time: "12 PM", value: 55 },
    { time: "1 PM", value: 40 },
    { time: "2 PM", value: 75 },
    { time: "3 PM", value: 50 },
  ];

  return (
    <div className={styles.panel}>

      <div className={styles.panelHeading}>

        <div>
          <h3>Daily Movement Statistics</h3>
          <p>Illustrative hourly movement data</p>
        </div>

        <span className={styles.todayLabel}>
          TODAY
        </span>

      </div>

      <div className={styles.chart}>

        {chartData.map((item, index) => (

          <div className={styles.chartColumn} key={index}>

            <div
              className={styles.chartBar}
              style={{ height: `${item.value}%` }}
            ></div>

            <span>{item.time}</span>

          </div>

        ))}

      </div>

      <div className={styles.chartLegend}>
        <span></span>
        People movement (illustrative)
      </div>

    </div>
  );
}

export default DailyMovementChart;
