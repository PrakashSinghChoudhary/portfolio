export const date = "06 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "interface-anatomy",
    label: "Interface Anatomy & Rules",
  },
  {
    num: "02",
    id: "multiple-interfaces",
    label: "Multiple Interfaces & Extending",
  },
  {
    num: "03",
    id: "modern-interface-features",
    label: "Default, Static & Private Methods",
  },
  {
    num: "04",
    id: "diamond-conflict",
    label: "Resolving Default Method Conflicts",
  },
  {
    num: "05",
    id: "functional-interfaces",
    label: "Functional Interfaces & Lambdas",
  },
  {
    num: "06",
    id: "sealed-and-marker",
    label: "Marker & Sealed Interfaces",
  },
  {
    num: "07",
    id: "checklist",
    label: "Quick Recap",
  },
];

export const calloutInterfaceContract = [
  {
    k: "A CONTRACT, NOT A CLASS",
    d: "Think of a Java interface like a USB-C port. The port defines the exact shape and rules (the contract). Whether you plug in a phone charger, monitor, or SSD, it works because both sides obey the same contract—without needing to know each other's internals.",
    bad: false,
    title: "MENTAL MODEL",
  },
];

export const calloutDiamondTrap = [
  {
    k: "RESOLVING CONFLICTING DEFAULTS",
    d: "If a class implements two interfaces that both define the exact same default method signature, Java will refuse to compile. You must override the method in your class and explicitly pick InterfaceName.super.methodName() or provide your own implementation.",
    bad: true,
    title: "COMPILER RULE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/java/oop-four-pillars", text: "Java" },
  { link: "", text: "Interfaces" },
];

export const basicInterfaceCode = `public interface StorageService {
    // Fields in an interface are ALWAYS 'public static final' constants
    int MAX_SIZE_MB = 50;

    // Methods without a body are implicitly 'public abstract'
    void upload(String filename, byte[] data);
    String getUrl(String filename);
}

class LocalStorage implements StorageService {
    @Override
    public void upload(String filename, byte[] data) {
        System.out.println("Saved " + filename + " (" + data.length + " bytes) to disk");
    }

    @Override
    public String getUrl(String filename) {
        return "/uploads/" + filename;
    }
}

public class Main {
    public static void main(String[] args) {
        StorageService storage = new LocalStorage();
        storage.upload("avatar.png", new byte[1024]);
        // Output: Saved avatar.png (1024 bytes) to disk

        System.out.println("Max MB: " + StorageService.MAX_SIZE_MB);
        // Output: Max MB: 50
    }
}`;

export const multipleInterfacesCode = `interface Readable {
    String read();
}

interface Writable {
    void write(String content);
}

// 1. Interfaces can extend multiple other interfaces
interface FileStore extends Readable, Writable {
    boolean exists();
}

// 2. Classes can implement multiple independent interfaces at once
interface Auditable {
    void audit(String user);
}

class DocumentRepo implements FileStore, Auditable {
    private String data = "";

    @Override
    public String read() { return data; }

    @Override
    public void write(String content) { this.data = content; }

    @Override
    public boolean exists() { return !data.isEmpty(); }

    @Override
    public void audit(String user) {
        System.out.println("Audit logged for " + user);
    }
}

public class Main {
    public static void main(String[] args) {
        DocumentRepo repo = new DocumentRepo();
        repo.write("Hello Interfaces");
        repo.audit("Asha");
        // Output: Audit logged for Asha

        System.out.println("Exists=" + repo.exists() + " Data=" + repo.read());
        // Output: Exists=true Data=Hello Interfaces
    }
}`;

export const modernInterfaceMethodsCode = `public interface Notifier {
    // 1. Abstract method: subclasses must implement this
    void send(String message);

    // 2. Default method (Java 8+): optional shared behavior classes inherit automatically
    default void sendUrgent(String message) {
        log("URGENT", message);
        send("[URGENT] " + message);
    }

    // 3. Static method (Java 8+): helper attached to the interface itself
    static Notifier console() {
        return msg -> System.out.println("Console -> " + msg);
    }

    // 4. Private method (Java 9+): internal helper shared by default methods
    private void log(String level, String message) {
        System.out.println("[" + level + "] Preparing notification: " + message);
    }
}

public class Main {
    public static void main(String[] args) {
        Notifier notifier = Notifier.console();
        notifier.sendUrgent("Server CPU at 95%");
        // Output: [URGENT] Preparing notification: Server CPU at 95%
        // Output: Console -> [URGENT] Server CPU at 95%
    }
}`;

export const diamondConflictCode = `interface EmailChannel {
    default void notifyUser() {
        System.out.println("Notifying via Email");
    }
}

interface SmsChannel {
    default void notifyUser() {
        System.out.println("Notifying via SMS");
    }
}

// Both interfaces have default notifyUser() -> must override to break the tie!
class AlertService implements EmailChannel, SmsChannel {
    @Override
    public void notifyUser() {
        EmailChannel.super.notifyUser(); // Explicitly choose EmailChannel's version
        SmsChannel.super.notifyUser();   // Or call both!
    }
}

public class Main {
    public static void main(String[] args) {
        AlertService service = new AlertService();
        service.notifyUser();
        // Output: Notifying via Email
        // Output: Notifying via SMS
    }
}`;

export const functionalInterfaceCode = `@FunctionalInterface
interface DiscountRule {
    // Exactly ONE abstract method allowed!
    double apply(double price);

    // Default and static methods are still fine
    default String description() {
        return "Custom discount rule";
    }
}

public class Main {
    public static void main(String[] args) {
        // Implement the interface inline using a concise lambda expression
        DiscountRule tenPercentOff = price -> price * 0.90;
        DiscountRule flatFiftyOff = price -> Math.max(0, price - 50);

        System.out.println("VIP price  : " + tenPercentOff.apply(1000));
        // Output: VIP price  : 900.0

        System.out.println("Promo price: " + flatFiftyOff.apply(1000));
        // Output: Promo price: 950.0
    }
}`;

export const sealedInterfaceCode = `// Sealed interface (Java 17+): strictly controls which classes can implement it
public sealed interface PaymentResult permits PaymentSuccess, PaymentFailed {}

record PaymentSuccess(String transactionId) implements PaymentResult {}
record PaymentFailed(String reason) implements PaymentResult {}

public class Main {
    public static void main(String[] args) {
        PaymentResult result = new PaymentSuccess("TXN-9042");

        // Java knows every possible subtype—no 'default' branch needed!
        String summary = switch (result) {
            case PaymentSuccess s -> "Paid! ID=" + s.transactionId();
            case PaymentFailed f  -> "Failed: " + f.reason();
        };

        System.out.println(summary);
        // Output: Paid! ID=TXN-9042
    }
}`;
