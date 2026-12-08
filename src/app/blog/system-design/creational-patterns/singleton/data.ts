export const date = "12 Nov 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "what-is-the-singleton-pattern",
    label: "What is the Singleton Pattern?",
  },
  {
    num: "02",
    id: "why-and-when-to-use-it",
    label: "Why and When to Use It",
  },
  {
    num: "03",
    id: "idiomatic-java-implementation",
    label: "Idiomatic Java Implementation",
  },
  {
    num: "04",
    id: "real-world-examples",
    label: "Real-World Examples in Production",
  },
  {
    num: "05",
    id: "the-java-twist-enum-singletons",
    label: "The Java Twist: Enum Singletons",
  },
  {
    num: "06",
    id: "the-dark-side-anti-pattern-warnings",
    label: "The Dark Side: Why Developers Hate It",
  },
  {
    num: "07",
    id: "how-to-do-it-better-dependency-injection",
    label: "Refactoring: Singleton via DI",
  },
  {
    num: "08",
    id: "advantages-and-disadvantages",
    label: "Advantages and Disadvantages",
  },
];

export const calloutSingleton = [
  {
    k: "THE HIGHLANDER RULE",
    d: "There can only be one. The Singleton guarantees a class has exactly one instance throughout the entire JVM lifecycle and offers a global access point to it.",
    bad: false,
    title: "RULE",
  },
];

export const calloutAntiPattern = [
  {
    k: "GLOBAL STATE IN DISGUISE",
    d: "When abused, singletons turn into glorified global variables that hide architectural dependencies, tightly couple modules, and cause state leakage across automated JUnit tests.",
    bad: true,
    title: "ALERT",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/system-design/creational-patterns/singleton", text: "Creational Patterns" },
  { link: "", text: "Singleton Pattern" },
];

export const classicSingletonCode = `import java.util.UUID;

public class DatabaseConnectionPool {
    // 'volatile' guarantees threads never read a half-constructed instance
    private static volatile DatabaseConnectionPool instance;
    private final String poolId;
    private int activeConnections = 0;

    private DatabaseConnectionPool() {
        this.poolId = UUID.randomUUID().toString().substring(0, 7);
        System.out.println("[DB Pool] Initialized connection pool #" + poolId);
    }

    // Thread-safe Double-Checked Locking
    public static DatabaseConnectionPool getInstance() {
        if (instance == null) {
            synchronized (DatabaseConnectionPool.class) {
                if (instance == null) {
                    instance = new DatabaseConnectionPool();
                }
            }
        }
        return instance;
    }

    public String query(String sql) {
        activeConnections++;
        return "OK (pool=" + poolId + ", active=" + activeConnections + ")";
    }

    public static void main(String[] args) {
        DatabaseConnectionPool db1 = DatabaseConnectionPool.getInstance();
        DatabaseConnectionPool db2 = DatabaseConnectionPool.getInstance();

        System.out.println("Same instance? " + (db1 == db2));
        // Output: [DB Pool] Initialized connection pool #a4f9c12
        // Output: Same instance? true
    }
}`;

export const configManagerCode = `import java.util.Map;

public class ConfigurationManager {
    private static volatile ConfigurationManager instance;

    private final int port;
    private final String environment;
    private final String databaseUrl;
    private final Map<String, Boolean> featureFlags;

    private ConfigurationManager() {
        this.port = Integer.parseInt(System.getenv().getOrDefault("PORT", "8080"));
        this.environment = System.getenv().getOrDefault("APP_ENV", "development");
        this.databaseUrl = System.getenv().getOrDefault(
            "DATABASE_URL", "jdbc:postgresql://localhost:5432/app"
        );
        this.featureFlags = Map.of(
            "newCheckoutFlow", Boolean.parseBoolean(System.getenv("FEATURE_NEW_CHECKOUT")),
            "aiAssistant", Boolean.parseBoolean(System.getenv("FEATURE_AI_ASSISTANT"))
        );
    }

    public static ConfigurationManager getInstance() {
        if (instance == null) {
            synchronized (ConfigurationManager.class) {
                if (instance == null) instance = new ConfigurationManager();
            }
        }
        return instance;
    }

    public int port() { return port; }
    public String environment() { return environment; }
    public boolean isFeatureEnabled(String key) { return featureFlags.getOrDefault(key, false); }
}

// Usage anywhere:
// ConfigurationManager config = ConfigurationManager.getInstance();
// int port = config.port(); // Output: 8080`;

export const loggerCode = `import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Queue;
import java.util.concurrent.ConcurrentLinkedQueue;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public class TelemetryLogger {
    private final Queue<String> logsQueue = new ConcurrentLinkedQueue<>();

    // Bill Pugh Static Inner Helper: thread-safe & lazy without synchronized overhead
    private static class Holder {
        private static final TelemetryLogger INSTANCE = new TelemetryLogger();
    }

    private TelemetryLogger() {
        var scheduler = Executors.newSingleThreadScheduledExecutor();
        scheduler.scheduleAtFixedRate(this::flush, 5, 5, TimeUnit.SECONDS);
    }

    public static TelemetryLogger getInstance() {
        return Holder.INSTANCE;
    }

    public void log(String level, String msg) {
        logsQueue.offer(Instant.now() + " [" + level + "] " + msg);
    }

    private void flush() {
        if (logsQueue.isEmpty()) return;
        List<String> batch = new ArrayList<>();
        String item;
        while ((item = logsQueue.poll()) != null) {
            batch.add(item);
        }
        System.out.println("[Telemetry] Flushed " + batch.size() + " log events");
    }
}`;

export const enumSingletonCode = `// Joshua Bloch's Effective Java pattern: Reflection-proof & Serialization-safe!
public enum AppSettings {
    INSTANCE;

    private final String apiUrl = "https://api.domain.com";
    private final int retries = 3;

    public String getApiUrl() { return apiUrl; }
    public int getRetries() { return retries; }
}

public class Main {
    public static void main(String[] args) {
        AppSettings s1 = AppSettings.INSTANCE;
        AppSettings s2 = AppSettings.INSTANCE;

        System.out.println("Same ref: " + (s1 == s2) + " | API: " + s1.getApiUrl());
        // Output: Same ref: true | API: https://api.domain.com
    }
}`;

export const diContainerCode = `import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

public interface CacheManager {
    String get(String key);
    void set(String key, String value);
}

// Normal public class: Spring's DI container manages the single instance!
@Service
public class RedisCacheManager implements CacheManager {
    private final Map<String, String> cache = new ConcurrentHashMap<>();

    @Override
    public String get(String key) {
        return cache.get(key);
    }

    @Override
    public void set(String key, String value) {
        cache.put(key, value);
    }
}

// Inject CacheManager via constructor—easy to unit-test with a mock!`;
