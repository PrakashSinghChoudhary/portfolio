export const date = "12 Nov 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "the-problem-with-hardcoded-instantiation",
    label: "The Problem with Hardcoding 'new'",
  },
  {
    num: "02",
    id: "what-is-the-factory-method",
    label: "What is the Factory Method Pattern?",
  },
  {
    num: "03",
    id: "simple-factory-vs-factory-method-vs-abstract-factory",
    label: "Simple Factory vs Factory Method vs Abstract Factory",
  },
  {
    num: "04",
    id: "real-world-example-payment-gateway",
    label: "Real-World Example 1: Multi-Provider Payment Gateway",
  },
  {
    num: "05",
    id: "real-world-example-multi-channel-notifications",
    label: "Real-World Example 2: Multi-Channel Notification Engine",
  },
  {
    num: "06",
    id: "modern-java-pattern-registry-factory",
    label: "Modern Java Variant: The Registry Factory",
  },
  {
    num: "07",
    id: "when-to-use-and-when-to-avoid",
    label: "When to Use and When to Avoid",
  },
  {
    num: "08",
    id: "advantages-and-disadvantages",
    label: "Advantages and Disadvantages",
  },
];

export const calloutFactoryMethod = [
  {
    k: "THE GANG OF FOUR DEFINITION",
    d: "Define an interface for creating an object, but let subclasses decide which class to instantiate. Factory Method lets a class defer instantiation to subclasses.",
    bad: false,
    title: "GOF",
  },
];

export const calloutComparison = [
  {
    k: "SIMPLE FACTORY (NOT A GOF PATTERN)",
    d: "A standalone helper method containing a switch/case that returns different objects. Straightforward, but violates the Open/Closed Principle when adding new types.",
    bad: false,
    title: "SIMPLE",
  },
  {
    k: "FACTORY METHOD (INHERITANCE-BASED)",
    d: "Relies on inheritance. A base creator class defines an abstract factory method, allowing subclasses to override it and return specific product instances.",
    bad: false,
    title: "METHOD",
  },
  {
    k: "ABSTRACT FACTORY (OBJECT FAMILIES)",
    d: "Defines an interface for creating entire families of related or dependent objects (e.g., Windows UI vs macOS UI) without specifying their concrete classes.",
    bad: false,
    title: "FAMILY",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/system-design/creational-patterns/factory-method", text: "Creational Patterns" },
  { link: "", text: "Factory Method" },
];

export const paymentGatewayCode = `record PaymentResult(boolean success, String transactionId) {}

public interface PaymentGateway {
    PaymentResult charge(double amount, String currency);
    boolean refund(String transactionId);
}

class StripeGateway implements PaymentGateway {
    @Override
    public PaymentResult charge(double amount, String currency) {
        System.out.println("[Stripe] Processing " + currency + " " + amount);
        return new PaymentResult(true, "ch_stripe_101");
    }

    @Override
    public boolean refund(String transactionId) {
        System.out.println("[Stripe] Refunding " + transactionId);
        return true;
    }
}

class PayPalGateway implements PaymentGateway {
    @Override
    public PaymentResult charge(double amount, String currency) {
        System.out.println("[PayPal] Processing " + currency + " " + amount);
        return new PaymentResult(true, "pay_paypal_202");
    }

    @Override
    public boolean refund(String transactionId) {
        System.out.println("[PayPal] Refunding " + transactionId);
        return true;
    }
}

// Abstract Creator defines the workflow and defers creation to subclasses
abstract class PaymentProcessor {
    protected abstract PaymentGateway createGateway();

    public PaymentResult processOrder(String orderId, double amount, String currency) {
        PaymentGateway gateway = createGateway();
        System.out.println("[Order #" + orderId + "] Starting checkout pipeline...");
        PaymentResult result = gateway.charge(amount, currency);
        if (result.success()) {
            System.out.println("[Order #" + orderId + "] Verified TX: " + result.transactionId());
        }
        return result;
    }
}

class StripePaymentProcessor extends PaymentProcessor {
    @Override
    protected PaymentGateway createGateway() { return new StripeGateway(); }
}

class PayPalPaymentProcessor extends PaymentProcessor {
    @Override
    protected PaymentGateway createGateway() { return new PayPalGateway(); }
}

public class Main {
    public static void main(String[] args) {
        PaymentProcessor stripe = new StripePaymentProcessor();
        stripe.processOrder("ORD-9842", 149.99, "USD");
        // Output: [Order #ORD-9842] Starting checkout pipeline...
        // Output: [Stripe] Processing USD 149.99
        // Output: [Order #ORD-9842] Verified TX: ch_stripe_101
    }
}`;

export const notificationFactoryCode = `public interface NotificationChannel {
    void send(String recipient, String message);
}

class EmailChannel implements NotificationChannel {
    @Override
    public void send(String recipient, String message) {
        System.out.println("[Email] Sending to " + recipient + ": " + message);
    }
}

class SMSChannel implements NotificationChannel {
    @Override
    public void send(String recipient, String message) {
        System.out.println("[SMS] Sending to " + recipient + ": " + message);
    }
}

class PushChannel implements NotificationChannel {
    @Override
    public void send(String recipient, String message) {
        System.out.println("[Push] Sending to token " + recipient + ": " + message);
    }
}

abstract class NotificationDispatcher {
    protected abstract NotificationChannel createChannel();

    public void dispatchAlert(String contact, String alertText) {
        NotificationChannel channel = createChannel();
        channel.send(contact, "[ALERT]: " + alertText);
    }
}

class EmailDispatcher extends NotificationDispatcher {
    @Override
    protected NotificationChannel createChannel() { return new EmailChannel(); }
}

class SMSDispatcher extends NotificationDispatcher {
    @Override
    protected NotificationChannel createChannel() { return new SMSChannel(); }
}

class PushDispatcher extends NotificationDispatcher {
    @Override
    protected NotificationChannel createChannel() { return new PushChannel(); }
}

// Usage:
// NotificationDispatcher alerts = new SMSDispatcher();
// alerts.dispatchAlert("+91-9876543210", "OTP: 482910");
// Output: [SMS] Sending to +91-9876543210: [ALERT]: OTP: 482910`;

export const registryFactoryCode = `import java.util.EnumMap;
import java.util.Map;
import java.util.function.Supplier;

enum ProviderType { STRIPE, PAYPAL, RAZORPAY }

interface PaymentService {
    void pay(double amount);
}

public class PaymentGatewayRegistry {
    private static final Map<ProviderType, Supplier<PaymentService>> registry =
        new EnumMap<>(ProviderType.class);

    public static void register(ProviderType type, Supplier<PaymentService> creator) {
        registry.put(type, creator);
    }

    public static PaymentService create(ProviderType type) {
        Supplier<PaymentService> creator = registry.get(type);
        if (creator == null) {
            throw new IllegalArgumentException("Unsupported provider: " + type);
        }
        return creator.get();
    }

    public static void main(String[] args) {
        register(ProviderType.STRIPE, () -> amount -> System.out.println("Paid " + amount + " via Stripe"));
        register(ProviderType.PAYPAL, () -> amount -> System.out.println("Paid " + amount + " via PayPal"));

        PaymentService gateway = create(ProviderType.STRIPE);
        gateway.pay(500);
        // Output: Paid 500.0 via Stripe
    }
}`;
