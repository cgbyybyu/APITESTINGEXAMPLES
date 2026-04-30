package poc.api;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.intuit.karate.Results;
import com.intuit.karate.Runner;
import com.intuit.karate.Suite;
import com.intuit.karate.core.Scenario;
import com.intuit.karate.core.ScenarioResult;
import java.io.File;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.stream.Collectors;
import net.masterthought.cucumber.Configuration;
import net.masterthought.cucumber.ReportBuilder;
import org.apache.commons.io.FileUtils;
import org.junit.jupiter.api.Test;

public class TestParallel {

  @Test
  public void testParallel() {
    int retryCount = Integer.parseInt(System.getProperty("karate.retry", "2"));
    Results results = Runner.path("classpath:poc").reportDir("target/surefire-reports")
        .tags("~@ignore")
        .outputJunitXml(true)
        .outputCucumberJson(true)
        .clientFactory(ApacheHttpClientFixEOF::new)
        .parallel(5);
    results = rerunFailedTests(results, retryCount);
    outputEnvironment();
    generateReport(results.getReportDir());

    assertEquals(0, results.getFailCount(), results.getErrorMessages());
  }

  // Retry for failed scenarios, ref. https://github.com/karatelabs/karate/issues/2578
  public static Results rerunFailedTests(Results results, int rerunCount) {
    for (int i = 1; i <= rerunCount; ++i) {
      List<ScenarioResult> failed = results.getScenarioResults().filter(sr -> sr.isFailed()).collect(Collectors.toList());
      if (failed.isEmpty()) {
        return results;
      }
      final Suite suite = results.getSuite();
      final int attempt = i;
      System.out.println(failed.size() + " failed tests. retry attempt: " + attempt);
      List<ScenarioResult> retriedResults = failed.parallelStream().parallel().map(
          scenarioResult -> {
            Scenario scenario = scenarioResult.getScenario();
            System.out.println("retrying scenario: " + scenario.getName() + ", attempt: " + attempt);
            try {
              return suite.retryScenario(scenario);
            } catch (NullPointerException e) {
              System.out.println("retry continuing after exception for scenario" + scenario.getName() + " - exception: " + e);
              return scenarioResult;
            }
          }
      ).collect(Collectors.toList());
      for (ScenarioResult sr : retriedResults) {
        results = results.getSuite().updateResults(sr);
      }
    }
    return results;
  }

  public static void generateReport(String karateOutputPath) {
    Collection<File> jsonFiles = FileUtils.listFiles(new File(karateOutputPath), new String[] {"json"}, true);
    List<String> jsonPaths = new ArrayList<>(jsonFiles.size());
    jsonFiles.forEach(file -> jsonPaths.add(file.getAbsolutePath()));
    Configuration config = new Configuration(new File("target"), "poc");
    ReportBuilder reportBuilder = new ReportBuilder(jsonPaths, config);
    reportBuilder.generateReports();
  }

  public void outputEnvironment() {
    System.out.println("=========================");
    System.out.println("Environment: " + System.getProperty("env.printout"));
    System.out.println("=========================\n");
  }
}
