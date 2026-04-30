package poc.api.dummyjson
import io.gatling.core.Predef._
import com.intuit.karate.gatling.PreDef._
import scala.concurrent.duration._
import scala.language.postfixOps

class TestPerformanceGetCall extends Simulation {
  val getItem = scenario("getProduct").exec(karateFeature("classpath:poc/api/dummyjson/products/getProduct.feature"));
  setUp{
    getItem.inject(rampUsers(100) during (5 seconds))
  }
}
