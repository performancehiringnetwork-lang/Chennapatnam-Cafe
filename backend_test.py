import requests
import sys
import json
from datetime import datetime

class ChennapatnamAPITester:
    def __init__(self, base_url="https://south-indian-brew.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            print(f"Response Status: {response.status_code}")
            print(f"Response Body: {response.text[:200]}...")

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                return True, response.json() if response.text else {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                self.failed_tests.append(f"{name}: Expected {expected_status}, got {response.status_code}")
                return False, {}

        except requests.exceptions.RequestException as e:
            print(f"❌ Failed - Network Error: {str(e)}")
            self.failed_tests.append(f"{name}: Network Error - {str(e)}")
            return False, {}
        except json.JSONDecodeError as e:
            print(f"❌ Failed - JSON Decode Error: {str(e)}")
            self.failed_tests.append(f"{name}: JSON Decode Error - {str(e)}")
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append(f"{name}: Error - {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test GET /api/ - should return welcome message"""
        success, response = self.run_test(
            "Root Endpoint",
            "GET",
            "api/",
            200
        )
        if success and 'message' in response:
            print(f"Welcome message: {response['message']}")
        return success

    def test_create_review(self):
        """Test POST /api/reviews - create a review"""
        review_data = {
            "name": "Test User",
            "email": "test@example.com",
            "rating": 5,
            "review_text": "Amazing filter coffee! Authentic taste and great ambience.",
            "visit_type": "Dine-in"
        }
        
        success, response = self.run_test(
            "Create Review",
            "POST",
            "api/reviews",
            200,
            data=review_data
        )
        
        if success:
            print(f"Created review with ID: {response.get('id', 'N/A')}")
            return response.get('id')
        return None

    def test_get_reviews(self):
        """Test GET /api/reviews - should return list of reviews"""
        success, response = self.run_test(
            "Get Reviews",
            "GET",
            "api/reviews",
            200
        )
        
        if success and isinstance(response, list):
            print(f"Found {len(response)} reviews")
            if len(response) > 0:
                print(f"Latest review: {response[0].get('name', 'N/A')} - {response[0].get('rating', 'N/A')} stars")
        return success

    def test_newsletter_subscription(self):
        """Test POST /api/newsletter - subscribe with email"""
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        newsletter_data = {
            "email": f"newsletter_{timestamp}@example.com"
        }
        
        success, response = self.run_test(
            "Newsletter Subscription",
            "POST",
            "api/newsletter",
            200,
            data=newsletter_data
        )
        
        if success:
            print(f"Newsletter subscription ID: {response.get('id', 'N/A')}")
        return success

    def test_duplicate_newsletter_subscription(self):
        """Test POST /api/newsletter with same email - should return 400 error"""
        newsletter_data = {
            "email": "duplicate_test@example.com"
        }
        
        # First subscription should succeed
        success1, response1 = self.run_test(
            "First Newsletter Subscription",
            "POST",
            "api/newsletter",
            200,
            data=newsletter_data
        )
        
        # Second subscription with same email should fail
        success2, response2 = self.run_test(
            "Duplicate Newsletter Subscription",
            "POST",
            "api/newsletter",
            400,
            data=newsletter_data
        )
        
        if success1 and success2:
            print("Correctly handled duplicate email subscription")
            return True
        return False

    def run_all_tests(self):
        """Run all API tests in sequence"""
        print("🚀 Starting Chennapatnam Filter Coffee API Tests")
        print("=" * 60)
        
        # Test 1: Root endpoint
        self.test_root_endpoint()
        
        # Test 2: Create review
        review_id = self.test_create_review()
        
        # Test 3: Get reviews
        self.test_get_reviews()
        
        # Test 4: Newsletter subscription
        self.test_newsletter_subscription()
        
        # Test 5: Duplicate newsletter subscription (should fail)
        self.test_duplicate_newsletter_subscription()
        
        # Print final results
        print("\n" + "=" * 60)
        print(f"📊 FINAL RESULTS")
        print(f"Tests Run: {self.tests_run}")
        print(f"Tests Passed: {self.tests_passed}")
        print(f"Tests Failed: {self.tests_run - self.tests_passed}")
        
        if self.failed_tests:
            print("\n❌ FAILED TESTS:")
            for failed_test in self.failed_tests:
                print(f"  - {failed_test}")
        else:
            print("\n✅ All tests passed!")
        
        return self.tests_passed == self.tests_run

def main():
    tester = ChennapatnamAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())