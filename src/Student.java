public class Student {

    private int id;
    private String name;
    private int age;
    private String department;
    private int marks;
    private String location;

    public Student(String name, int age, String department, int marks, String location) {
        this.name = name;
        this.age = age;
        this.department = department;
        this.marks = marks;
        this.location = location;
    }

    public int getId() { return id; }
    public String getName() { return name; }
    public int getAge() { return age; }
    public String getDepartment() { return department; }
    public int getMarks() { return marks; }
    public String getLocation() { return location; }
}
