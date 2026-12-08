export const date = "05 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "hiding-state",
    label: "Hiding State with Access Control",
  },
  {
    num: "02",
    id: "broken-vs-safe",
    label: "Broken vs. Safe Account Example",
  },
  {
    num: "03",
    id: "behaviour-over-setters",
    label: "Actions Instead of Blind Setters",
  },
  {
    num: "04",
    id: "real-life-example",
    label: "Real-Life Example: Seat Booking",
  },
  {
    num: "05",
    id: "takeaways",
    label: "Quick Recap",
  },
];

export const calloutCapsule = [
  {
    k: "WHAT IS ENCAPSULATION?",
    d: "Think of a class like a capsule: you hide the sensitive data inside (private) and expose only a few safe buttons on the outside (public methods) that check the rules before changing anything.",
    bad: false,
    title: "SIMPLE IDEA",
  },
];

export const calloutListLeak = [
  {
    k: "WATCH OUT FOR MUTABLE LISTS",
    d: "Even when a List is private, returning it directly lets outsiders run account.history().add(\"fake\") and sneak past your rules. Always return Collections.unmodifiableList(history) or List.copyOf(history) instead.",
    bad: true,
    title: "COMMON TRAP",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/java/oop-four-pillars", text: "Java" },
  { link: "", text: "Encapsulation" },
];

export const brokenAccountCode = `// BROKEN: public fields let any code put the account into an impossible state
public class BrokenAccount {
    public String owner;
    public long balance;
    public boolean frozen;
}

public class Main {
    public static void main(String[] args) {
        BrokenAccount acc = new BrokenAccount();
        acc.owner = "Asha";
        acc.frozen = true;
        acc.balance = -5000; // Nothing stops negative money or frozen edits!

        System.out.println("frozen=" + acc.frozen + " balance=" + acc.balance);
        // Output: frozen=true balance=-5000
    }
}`;

export const safeAccountCode = `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class SafeAccount {
    private final String owner;
    private long balance;
    private boolean frozen;
    private final List<String> history = new ArrayList<>();

    public SafeAccount(String owner, long openingBalance) {
        if (openingBalance < 0) {
            throw new IllegalArgumentException("Opening balance cannot be negative");
        }
        this.owner = owner;
        this.balance = openingBalance;
    }

    public void deposit(long amount) {
        if (frozen) throw new IllegalStateException("Account is frozen");
        if (amount <= 0) throw new IllegalArgumentException("Amount must be positive");
        balance += amount;
        history.add("deposit " + amount);
    }

    public void withdraw(long amount) {
        if (frozen) throw new IllegalStateException("Account is frozen");
        if (amount <= 0 || amount > balance) {
            throw new IllegalStateException("Invalid withdrawal: balance is " + balance);
        }
        balance -= amount;
        history.add("withdraw " + amount);
    }

    public void freeze() { frozen = true; }
    public String owner() { return owner; }
    public long balance() { return balance; }
    public List<String> history() { return Collections.unmodifiableList(history); }
}

public class Main {
    public static void main(String[] args) {
        SafeAccount safe = new SafeAccount("Asha", 1000);
        safe.deposit(500);
        // safe.withdraw(5000); -> Throws IllegalStateException: Invalid withdrawal
        // safe.history().add("hack"); -> Throws UnsupportedOperationException

        System.out.println(safe.owner() + " balance=" + safe.balance() + " history=" + safe.history());
        // Output: Asha balance=1500 history=[deposit 500]
    }
}`;

export const seatBookingCode = `// Real-life example: A movie or flight seat can only move FREE -> HELD -> SOLD
public class Seat {
    enum State { FREE, HELD, SOLD }

    private State state = State.FREE;
    private String holder;

    public void hold(String user) {
        if (state != State.FREE) {
            throw new IllegalStateException("Seat is already " + state);
        }
        state = State.HELD;
        holder = user;
    }

    public void sell(String user) {
        if (state != State.HELD || !user.equals(holder)) {
            throw new IllegalStateException("Only the person holding the seat can buy it");
        }
        state = State.SOLD;
    }

    public State state() { return state; }
}

public class Main {
    public static void main(String[] args) {
        Seat seat = new Seat();
        seat.hold("Asha");

        // seat.sell("Ravi"); -> Blocked! Ravi is not the holder.
        seat.sell("Asha");

        System.out.println("Seat state: " + seat.state());
        // Output: Seat state: SOLD
    }
}`;
