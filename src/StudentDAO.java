import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public class StudentDAO {

    // 1️⃣ ADD STUDENT (CREATE)
    public void addStudent(Student s) {

        String sql = "INSERT INTO student(name, age, department, marks, location) " +
                "VALUES (?, ?, ?, ?, ?)";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setString(1, s.getName());
            ps.setInt(2, s.getAge());
            ps.setString(3, s.getDepartment());
            ps.setInt(4, s.getMarks());
            ps.setString(5, s.getLocation());

            ps.executeUpdate();
            System.out.println("✅ Student added successfully");

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    // 2️⃣ VIEW STUDENTS (READ)
    public void viewStudents() {

        String sql = "SELECT * FROM student";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {

            System.out.println("\nID | Name | Age | Dept | Marks | Location");
            System.out.println("-------------------------------------------");

            while (rs.next()) {
                System.out.println(
                        rs.getInt("id") + " | " +
                                rs.getString("name") + " | " +
                                rs.getInt("age") + " | " +
                                rs.getString("department") + " | " +
                                rs.getInt("marks") + " | " +
                                rs.getString("location")
                );
            }

        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }

    // 3️⃣ UPDATE STUDENT (UPDATE) ✅ NEW
    public void updateStudent(int id, String department, int marks, String location) {

        String sql = "UPDATE student SET department=?, marks=?, location=? WHERE id=?";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setString(1, department);
            ps.setInt(2, marks);
            ps.setString(3, location);
            ps.setInt(4, id);

            int rows = ps.executeUpdate();

            if (rows > 0) {
                System.out.println("✏ Student updated successfully");
            } else {
                System.out.println("❌ Student ID not found");
            }

        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }

    // 4️⃣ DELETE STUDENT (DELETE)
    public void deleteStudent(int id) {

        String sql = "DELETE FROM student WHERE id=?";

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(sql)) {

            ps.setInt(1, id);
            ps.executeUpdate();
            System.out.println("🗑 Student deleted");

        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }
}
