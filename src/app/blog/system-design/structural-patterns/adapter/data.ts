export const date = "06 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "the-problem",
    label: "The Problem: Incompatible Interfaces",
  },
  {
    num: "02",
    id: "four-parts",
    label: "How the Adapter Pattern Works",
  },
  {
    num: "03",
    id: "java-implementation",
    label: "Payment Gateway Example in Java",
  },
  {
    num: "04",
    id: "object-vs-class-adapter",
    label: "Object Adapter vs. Class Adapter",
  },
  {
    num: "05",
    id: "java-stdlib-examples",
    label: "Real Adapters Built Into Java",
  },
  {
    num: "06",
    id: "checklist",
    label: "When to Use & Quick Recap",
  },
];

export const calloutAdapterAnalogy = [
  {
    k: "THE POWER PLUG ANALOGY",
    d: "Think of a travel power adapter. Your laptop charger has a US 3-pin plug, while the hotel wall outlet has an EU 2-pin socket. You do not rewire the hotel wall or saw off your charger—you snap an adapter in between to translate one shape into the other.",
    bad: false,
    title: "SIMPLE IDEA",
  },
];

export const calloutKeepItThin = [
  {
    k: "TRANSLATE ONLY, DO NOT ADD BUSINESS RULES",
    d: "An adapter's only job is converting method names, parameters, and return types between two interfaces. Keep pricing, retries, and validation inside your domain or service layer—never buried inside an adapter.",
    bad: true,
    title: "DESIGN RULE",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/system-design/structural-patterns/adapter", text: "Structural Patterns" },
  { link: "", text: "Adapter Pattern" },
];

export const incompatibleCode = `// 1. Target Interface: what our application expects everywhere
public interface PaymentProcessor {
    void pay(String orderId, double amountUsd);
}

// 2. Adaptee: a third-party / legacy SDK we CANNOT modify
//    Notice: different method name, swapped order, and amount in integer paise!
class LegacyRazorpaySdk {
    public void makePayment(int amountInPaise, String receiptRef) {
        System.out.println("Razorpay charged " + amountInPaise + " paise for " + receiptRef);
    }
}`;

export const adapterImplementationCode = `// 3. Adapter: implements our Target interface and wraps the incompatible SDK
class RazorpayAdapter implements PaymentProcessor {
    private static final double USD_TO_INR = 83.0;
    private final LegacyRazorpaySdk sdk;

    public RazorpayAdapter(LegacyRazorpaySdk sdk) {
        this.sdk = sdk;
    }

    @Override
    public void pay(String orderId, double amountUsd) {
        // Translate USD -> INR paise, and reorder arguments for the legacy SDK
        int paise = (int) Math.round(amountUsd * USD_TO_INR * 100);
        sdk.makePayment(paise, orderId);
    }
}

// 4. Client: talks ONLY to PaymentProcessor (completely unaware of LegacyRazorpaySdk)
class CheckoutService {
    private final PaymentProcessor processor;

    public CheckoutService(PaymentProcessor processor) {
        this.processor = processor;
    }

    public void checkout(String orderId, double usd) {
        processor.pay(orderId, usd);
    }
}

public class Main {
    public static void main(String[] args) {
        PaymentProcessor adapter = new RazorpayAdapter(new LegacyRazorpaySdk());
        CheckoutService service = new CheckoutService(adapter);

        service.checkout("ORD-101", 10.0);
        // Output: Razorpay charged 83000 paise for ORD-101
    }
}`;

export const stdlibAdapterCode = `import java.io.ByteArrayInputStream;
import java.io.InputStreamReader;
import java.io.BufferedReader;
import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) throws Exception {
        // 1. Arrays.asList() adapts a raw Java array into a List interface
        String[] rawTags = {"java", "patterns", "backend"};
        List<String> tagList = Arrays.asList(rawTags);
        System.out.println("Adapted list: " + tagList);
        // Output: Adapted list: [java, patterns, backend]

        // 2. InputStreamReader adapts a byte InputStream into a character Reader
        var byteStream = new ByteArrayInputStream("Hello Adapter!".getBytes());
        var reader = new BufferedReader(new InputStreamReader(byteStream));
        System.out.println("Adapted text: " + reader.readLine());
        // Output: Adapted text: Hello Adapter!
    }
}`;
