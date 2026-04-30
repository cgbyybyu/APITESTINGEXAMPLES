function fn() {
  let { env } = karate;
  if (!env) {
    env = 'dev';
  }

  karate.log('karate.env:', env);

  // Global HTTP client settings (adjust as needed)
  karate.configure('ssl', true);
  karate.configure('followRedirects', false);
  karate.configure('logPrettyRequest', true);
  karate.configure('logPrettyResponse', true);
  karate.configure('report', { showLog: true, showAllSteps: true });
  karate.configure('connectTimeout', 60000);
  karate.configure('readTimeout', 60000);

  // Optional: proxy — set via env or uncomment and fill in for your network
  // karate.configure("proxy", { uri: "http://proxy.example.com:8080", username: "user", password: "pass", nonProxyHosts: ["localhost"] });

  // DummyJSON public API — override host if needed: -Dapi.base.host=custom.host.com
  const baseHost = karate.properties['api.base.host'] || 'dummyjson.com';

  const config = {
    env,
    baseUrl:     `https://${baseHost}`,
    transReport: karate.properties['karate.transReport'] || 'false',
  };

  config.utils = karate.callSingle('classpath:poc/utils/utils.js', config);

  return config;
}
