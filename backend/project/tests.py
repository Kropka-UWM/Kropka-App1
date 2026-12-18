"""Regression tests for optional project integrations."""

# Standard Library
from importlib import reload
from unittest.mock import patch

# Django
from django.test import SimpleTestCase
from django.test import override_settings

# 3rd-party
from sentry_sdk.client import get_options
from sentry_sdk.integrations.django import DjangoIntegration

# Local
from . import settings_sentry


class SentrySettingsTests(SimpleTestCase):
    """Check the configuration used outside debug mode."""

    @override_settings(DEBUG=False)
    def test_sentry_options(self):
        """Validate SDK options without creating a transport or sending events."""
        with patch('sentry_sdk.init') as init:
            reload(settings_sentry)
        init.assert_called_once()
        options = get_options(**init.call_args.kwargs)
        self.assertTrue(options['data_collection']['user_info'])
        self.assertTrue(any(isinstance(i, DjangoIntegration) for i in options['integrations']))
